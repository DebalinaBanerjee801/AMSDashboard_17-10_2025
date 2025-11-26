import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-grievance-assign-heads',
  templateUrl: './grievance-assign-heads.component.html',
  styleUrls: ['./grievance-assign-heads.component.css']
})
export class GrievanceAssignHeadsComponent implements OnInit {
  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.getGrievancesList();
    this.loadZonalHeads();
  }

  private apiUrl = environment.apiUrl;
  private sessionData = JSON.parse(sessionStorage.getItem('AppSession') || '');

  sessionUserId: any = this.sessionData.userId;

  zoneNamesGlobal: any[] = [];

  zoneHeads: any[] = [];

  grievanceList: any[] = [];
  filteredGrievanceList: any[] = [];
  limit = 10;

  getGrievancesList(): void {
    this.http.get(`${this.apiUrl}/app/Grievance/list/0`)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.grievanceList = res.data;

            // console.log('Grievance List', this.grievanceList)

            this.filteredGrievanceList = this.grievanceList.map(row => ({
              ...row,
              zoneHeadId: row.zoneHeadId === 0 ? null : row.zoneHeadId,
              zoneHeadName: row.zoneHeadName || null,
              zoneName: row.zoneName || null
            }));

            this.zoneNameFilterCache = {};
            this.zoneHeadFilterCache = {};
            // this.updateStatusCounts();
            // this.applyGrievanceFilter();
          }
        },
        error: (err) => console.error(err)
      });
  }

  loadZonalHeads(): void {
    this.http.get(`${this.apiUrl}/zonal/head-list/0`)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.zoneHeads = res.data;
            // console.log('Zone Heads', this.zoneHeads);
            this.zoneNameFilterCache = {};
            this.zoneHeadFilterCache = {};
          }
        },
        error: (error) => {
          console.error(error);
          this.zoneHeads = [];
          this.zoneHeadFilterCache = {};
        }
      })
  }

  private zoneNameFilterCache: { [key: string]: any[] } = {};
  private zoneHeadFilterCache: { [key: string]: any[] } = {};

  getZoneNamesForRow(row: any): any[] {
  const key = `all`; // single cache key since district is ignored now

  if (!this.zoneNameFilterCache[key]) {
    const zoneNames = this.zoneHeads.map(z => z.zoneName);

    this.zoneNameFilterCache[key] = [...new Set(zoneNames)]
      .map(name => ({ zoneName: name }));
  }

  return this.zoneNameFilterCache[key];
}

  getZoneHeadsForRow(row: any): any[] {
    if (!row.zoneName) return []; // prevent default loading

    const key = `${row.zoneName}`;
    if (!this.zoneHeadFilterCache[key]) {
      this.zoneHeadFilterCache[key] = this.zoneHeads.filter(z =>
        // z.districtId === row.districtId &&
        // z.hospitalId === row.hospitalId &&
        z.zoneName === row.zoneName
      );
    }
    return this.zoneHeadFilterCache[key];
  }

  handleOnRowAssignClick(row: any){
    const payload = {
      grievanceId: row.id,
      grievanceTicketId: row.grievanceId,
      zoneName: row.zoneName,
      zoneHeadId: row.zoneHeadId,
      headAssignedRemarks: row.headAssignedRemarks,
      headAssignedBy: this.sessionUserId,
    }

    // console.log('Payload', payload);

    this.http.post(`${this.apiUrl}/app/Grievance/ticket-set-head-by-admin`, payload)
    .subscribe({
      next: (res: any) => {
        if(res.status === 'Success'){
          this.toastr.success(res.message);
          
          this.getGrievancesList();
        }
      },
      error: (err) => console.error(err)
    })
  }

}
