import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-grievance-assign',
  templateUrl: './grievance-assign.component.html',
  styleUrls: ['./grievance-assign.component.css']
})
export class GrievanceAssignComponent implements OnInit {
  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
    private router: Router
  ) { }

  private apiUrl = environment.apiUrl;

  session_data = JSON.parse(sessionStorage.getItem('AppSession') || 'null');

  ngOnInit(): void {
    // console.log(this.session_data);
    this.loadGrievanceListAndMembers();
  }

  zoneMembers: any[] = [];
  grievanceList: any[] = [];
  filteredGrievanceList: any = [];
  limit = 10;

  zoneHeadId = this.session_data.userId

  showAssignGrievanceModal = false;

  // submitType: string = 'Submit';

  grievanceObj: any = {
    // assignToId: '0',
    // assignRemarks: '',
    // assignDate: new Date().toISOString().split('T')[0],
  }

  isNewGrievance: boolean = true;

  ////////////// -----------   ///////////////
  selectedStatus: string = 'Pending';

  statusCounts: any = {
    Pending: 0,
    Assigned: 0,
    All: 0,
  }

  updateStatusCounts(): void {
    this.statusCounts = {
      Pending: 0,
      Assigned: 0,
      Transferred: 0,
      Requested: 0,
      All: 0
    };
    // debugger;
    for (const grievance of this.grievanceList) {
      const assignmentStatus = grievance.assignmentStatus;
      const grievanceStatus = grievance.grievanceStatus;
      const memberAssignedStatus = grievance.memberAssignedStatus;

      if (assignmentStatus == 'Pending') {
        this.statusCounts.Pending++;
      } if (assignmentStatus == 'Assigned') {
        this.statusCounts.Assigned++;
      } if(assignmentStatus == 'Transferred') {
        this.statusCounts.Transferred++
      } if(assignmentStatus == 'Requested') {
        this.statusCounts.Requested++
      }

      this.statusCounts.All++; 
    }
  }

  onStatusSwitch(status: string): void {
    this.selectedStatus = status;
    this.applyGreivanceAssignmentFilter();
  }

  applyGreivanceAssignmentFilter(): void {
    switch(this.selectedStatus) {
      case 'Pending' :
        this.filteredGrievanceList = this.grievanceList.filter(item => 
        ['Pending'].includes(item.assignmentStatus)
        );
      break;
      case 'Assigned' :
        this.filteredGrievanceList = this.grievanceList.filter(item => 
        ['Assigned'].includes(item.assignmentStatus)
        );
      break;
      case 'Transferred' :
        this.filteredGrievanceList = this.grievanceList.filter(item => 
        ['Transferred'].includes(item.assignmentStatus)
        );
      break;
      case 'Requested' :
        this.filteredGrievanceList = this.grievanceList.filter(item => 
        ['Requested'].includes(item.assignmentStatus)
        );
      break;
      default:
        this.filteredGrievanceList = [...this.grievanceList];
    }
  }

  ///////////// -------- ///////////////

  loadGrievanceListAndMembers(): void {
    this.http.get(`${this.apiUrl}/app/Grievance/get-grievances-assign-zone-members?zoneHeadId=${this.zoneHeadId}`)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.grievanceList = res.data.grievances;
            // this.filteredGrievanceList = [...this.grievanceList];
            // console.log('Grievance Filtered List: ', this.filteredGrievanceList);
            
            this.updateStatusCounts();
            this.applyGreivanceAssignmentFilter();
            // console.log(this.statusCounts);
            // console.log(this.grievanceList);
            this.zoneMembers = res.data.zoneMembers;

            // console.log(this.zoneMembers)
          }
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  openAssignGrievanceModal(row: any): void {
  this.showAssignGrievanceModal = true;
  // console.log(row);
    // debugger;
  if(row.assignId === 0) {
    this.isNewGrievance = true;
  } else {
    this.isNewGrievance = false;
  }

  this.grievanceObj = {

    assignId: row.assignId,
    approveStatus: row.approveStatus,

    grievanceId: row.id,
    grievanceTicket: row.grievanceId,
    zoneHeadId: row.zoneHeadId,
    zoneHeadName: row.zoneHeadName,

    isLogged: row.isLogged,
    assignToId: row.assignToId,
    assignRemarks: row.assignRemarks,
    assignDate: (row.assignDate && row.assignDate !== '1900-01-01T00:00:00')
      ? row.assignDate.split('T')[0]
      : new Date().toISOString().split('T')[0]
  };

  // Reset assign fields if this is a new assignment OR reassignment
  if (!row.assignId || row.approveStatus === 'Rejected') {
    this.grievanceObj.assignToId = 0;
    this.grievanceObj.assignRemarks = '';
    this.grievanceObj.assignDate = new Date().toISOString().split('T')[0];
  }

  console.log('Prepared Grievance Object:', this.grievanceObj);
}


  closeModal() {
    this.showAssignGrievanceModal = false;
    this.grievanceObj.assignToId = '0';
    this.grievanceObj.assignRemarks = '';
  }

  onSubmitClick(actionType: string): void {
    if (this.grievanceObj.assignToId == '0' || this.grievanceObj.assignRemarks == '') {
      this.toastr.warning('Please select member and enter remarks')
      return;
    }
    // console.log(this.grievanceObj.member);
    // console.log(this.grievanceObj.remarks);

    if (actionType === 'submit') {
      const payload = {
        id: 0,
        grievanceId: this.grievanceObj.grievanceId,
        grievanceTicket: this.grievanceObj.grievanceTicket,
        assignToId: this.grievanceObj.assignToId,
        assignToName: this.zoneMembers.find(z => z.zoneSubId == this.grievanceObj.assignToId)?.zoneSubName || '',
        assignById: this.grievanceObj.zoneHeadId,
        assignByName: this.grievanceObj.zoneHeadName,
        assignRemarks: this.grievanceObj.assignRemarks,
        assignDate: this.grievanceObj.assignDate,
      };

      // console.log(payload);

      this.http.post(`${this.apiUrl}/app/grievance/assign-member`, payload)
        .subscribe({
          next: (res: any) => {
            if (res.status == 'success') {
              this.loadGrievanceListAndMembers();
              this.toastr.success(res.message);
              this.showAssignGrievanceModal = false;
            } else if (res.status == 'failed') {
              this.toastr.warning(res.message);
            }
          },
          error: (error) => {
            console.error(error);
          }
        })
    }
    else if (actionType === 'update') {
      const payload = {
        id: this.grievanceObj.assignId,
        grievanceId: this.grievanceObj.grievanceId,
        grievanceTicket: this.grievanceObj.grievanceTicket,
        assignToId: this.grievanceObj.assignToId,
        assignToName: this.zoneMembers.find(z => z.zoneSubId == this.grievanceObj.assignToId)?.zoneSubName || '',
        assignById: this.grievanceObj.zoneHeadId,
        assignByName: this.grievanceObj.zoneHeadName,
        assignRemarks: this.grievanceObj.assignRemarks,
        assignDate: this.grievanceObj.assignDate,
      }

      // console.log(payload);

      this.http.post(`${this.apiUrl}/app/grievance/update-assign-member`, payload)
        .subscribe({
          next: (res: any) => {
            if (res.status == 'success') {
              this.loadGrievanceListAndMembers();
              this.toastr.success(res.message);
              this.showAssignGrievanceModal = false;
            } else if (res.status == 'failed') {
              this.toastr.warning(res.message);
            }
          },
          error: (error) => {
            console.error(error);
          }
        })
    }
  }

  handleRequest(approvalType: string, row: any): void {
    // console.log(approvalType, row);

    const payload = {
      assignId: row.assignId,
      grievanceId: row.id,
      grievanceTicketId: row.grievanceId,
      requestApproved: approvalType,
      requestApprovedRemarks: row.requestApprovedRemarks
    }

    console.log(payload);

    this.http.post(`${this.apiUrl}/app/Grievance/request-approval`, payload)
    .subscribe({
      next: (res: any) => {
        if(res.status === 'Success') {
          this.toastr.success(res.message);
          this.loadGrievanceListAndMembers();
        }
      },
      error: (err) => console.error(err)
    })
  }

}
