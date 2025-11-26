import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-grievance-assign-to-list',
  templateUrl: './grievance-assign-to-list.component.html',
  styleUrls: ['./grievance-assign-to-list.component.css']
})
export class GrievanceAssignToListComponent implements OnInit {
  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
    private notificationService: NotificationService
  ) { }

  private apiUrl = environment.apiUrl;
  private sessionDtl = JSON.parse(sessionStorage.getItem('AppSession') || 'null');
  private userId = this.sessionDtl.userId;

  ngOnInit(): void {
    this.getGrievancesAssigned(this.userId);
  }

  grievanceAssignedList: any[] = [];
  filteredAssignedList: any[] = [];
  limit = 10;

  showTransferModal: boolean = false;
  showRequestModal: boolean = false;

  //////////////////////
  transferObj: any = {};
  requestObj: any = {}; 

  getGrievancesAssigned(assignedToId: number): void {
    this.http.get(`${this.apiUrl}/app/grievance/list-to-member/${assignedToId}`)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.grievanceAssignedList = res.data;
            this.filteredAssignedList = [this.grievanceAssignedList];
          }
        },
        error: (err) => console.error('Api call error', err)
      });
  }

  logAssignedGrievance(row: any): void {

    if(row.isResolved === false) {
      this.toastr.warning('Unresolved assignments can not be logged!');
      return;
    }

    if (row.remarks == null || row.remarks == '') {
      this.toastr.warning('Remarks entry is mandatory!');
      return;
    }

    const payload = {
      assignId: row.assignId,
      isResolved: row.isResolved,
      resolvedRemarks: row.remarks,
      grievanceId: row.grievanceId,
      grievanceTicketId: row.grievanceTicket,
    }


    this.http.post(`${this.apiUrl}/app/grievance/update-assigned-by-member`, payload)
    .subscribe({
      next: (res: any) => {
        if(res.status === 'Success'){
          this.toastr.success(res.message);
          row.isLogged = true;
          // this.notificationService.triggerRefresh();
        }
      }, 
      error: (err) => console.error(err)
    })
  }

  closeModal(): void {
    this.showTransferModal = false;
  }

  closeRequestModal() {
    this.showRequestModal = false;
  }

  onRowTransferClick(row: any): void {

    this.transferObj =  {
      assignId: row.assignId,
      grievanceId: row.grievanceId,
      grievanceTicketId: row.grievanceTicket,
      zoneName: row.zoneName,
      zoneHeadId: row.zoneHeadId,
      zoneHeadName: row.zoneHeadName,
      zoneSubId: 0,
      zoneSubName: '',
      reason: '',
    };

    this.getZoneMember(this.transferObj.zoneName, this.transferObj.zoneHeadId, this.userId)

    this.showTransferModal = true;

  }

  onRowRequestClick(row: any): void {

    this.requestObj = {
      assignId: row.assignId,
      grievanceId: row.grievanceId,
      grievanceTicketId: row.grievanceTicket,
      zoneName: row.zoneName,
      zoneHeadId: row.zoneHeadId,
      zoneHeadName: row.zoneHeadName,
      reason: '',
    };

    this.showRequestModal = true;
  }

  zonalMembers: any[] = [];

  getZoneMember(zoneName: string, zoneHeadId: number, zoneMemberId: number): void {
    this.http.get(`${this.apiUrl}/Zonal/zone-member-list/0`)
    .subscribe({
      next: (res: any) => {

        if(res.status == 'Success'){
          this.zonalMembers = res.data
          .filter((item: { zoneName: string; zoneHeadId: number; zoneSubId: number }) => 
            item.zoneName === zoneName
           && item.zoneHeadId === zoneHeadId && item.zoneSubId !== zoneMemberId
          );

        }
      },
      error: (err) => console.error(err)
    })
  }

  onGrievanceTransferSubmit(): void {
    this.transferObj.zoneSubName = this.zonalMembers.find(z => z.zoneSubId === this.transferObj.zoneSubId).zoneSubName;

    const payload = {
      assignId: this.transferObj.assignId,
      grievanceId: this.transferObj.grievanceId,
      grievanceTicketId: this.transferObj.grievanceTicketId,
      zoneHeadId: this.transferObj.zoneHeadId,
      zoneSubId: this.transferObj.zoneSubId,
      zoneSubName: this.transferObj.zoneSubName,
      transferRemarks: this.transferObj.reason,
      transferById: this.userId,
    }

    
    this.http.post(`${this.apiUrl}/app/grievance/ticket-transfer-update`, payload)
    .subscribe({
      next: (res: any) => {
        // console.log(res.message);
        if(res.status == 'Success') {
          this.toastr.success(res.message);
          
          this.showTransferModal = false;
          this.getGrievancesAssigned(this.userId);
        }
      }
    })
  }

  onGrievanceRequestSubmit(): void {
    const payload = {
      assignId: this.requestObj.assignId,
      grievanceId: this.requestObj.grievanceId,
      grievanceTicketId: this.requestObj.grievanceTicketId,
      zoneHeadId: this.requestObj.zoneHeadId,
      requestRemarks: this.requestObj.reason,
      requestById: this.userId,
    }

    console.log('Request Click: ', payload);

     this.http.post(`${this.apiUrl}/app/grievance/ticket-change-request`, payload)
    .subscribe({
      next: (res: any) => {
        // console.log(res.message);
        if(res.status == 'Success') {
          this.toastr.success(res.message);
          
          this.showRequestModal = false;
          this.getGrievancesAssigned(this.userId);
        }
      }
    })

  };

}
