import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { debug, error } from 'console';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-zonal-member',
  templateUrl: './zonal-member.component.html',
  styleUrls: ['./zonal-member.component.css']
})
export class ZonalMemberComponent implements OnInit {
  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService,
  ) { }

  ngOnInit(): void {
    this.loadZoneHeadMembersList();
    this.loadZoneMembersAtRow();
  }

  private apiUrl = environment.apiUrl;

  sessionDtl = JSON.parse(sessionStorage.getItem('AppSession') || 'null');

  zoneNameSelect: any = [];
  zoneHeadSelect: any = [];
  zoneMemberSelect: any = [];

  zoneHeads: any[] = [];
  zoneMembers: any[] = [];
  zoneMembersRow: any[] = [];

  zoneHeadMembersList: any[] = [];
  filteredList: any[] = [];
  limit = 5;

  navigateBack(): void {
    this.router.navigate(['/home/manage-zone']);
  }

  loadZoneHeads(): void {
    this.http.get(`${this.apiUrl}/Zonal/head-list/0`)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.zoneHeads = res.data.filter((z: { zoneName: string; }) => z.zoneName === this.zoneNameSelect);
          }
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  loadZoneMembers(): void {
    // console.log('zone head selectd', this.zoneHeadSelect)
    this.http.get(`${this.apiUrl}/zonal/members-list/0/${this.zoneHeadSelect.zoneHeadId}`)
      // this.http.get(`${this.apiUrl}/zonal/members-list/0/0`)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.zoneMembers = res.data;
            // console.log(this.zoneMembers)
          }
        },
        error: (error) => {
          console.error(error);
        }
      });
  }

  loadZoneMembersAtRow(): void {
    this.http.get(`${this.apiUrl}/zonal/members-list/0/0`)
      // this.http.get(`${this.apiUrl}/zonal/members-list/0/0`)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.zoneMembersRow = res.data;
          }
        },
        error: (error) => {
          console.error(error);
        }
      });
  }

  clearFields(): void {
    this.zoneNameSelect = '';
    this.zoneHeadSelect = '';
    this.zoneMemberSelect = '';
    this.zoneHeads = [];
    this.zoneMembers = [];
  }

  onChangeZoneName(): void {
    if (this.zoneNameSelect != '') {
      this.loadZoneHeads();

    } else {
      this.zoneHeads = [];
    }
  }

  onChangeHead(): void {
    if (this.zoneHeadSelect != '') {
      this.loadZoneMembers();
    } else {
      this.zoneMembers = [];
    }
  }

  loadZoneHeadMembersList(): void {
    this.http.get(`${this.apiUrl}/zonal/head-members-list/0`)
      .subscribe({
        next: (res: any) => {
          // console.log('Member List', res);
          // Add selectedMembers array to each row
          this.zoneHeadMembersList = res.data.map((row: any) => ({
            ...row,
            selectedMembers: row.zoneMembers.map((m: { zoneSubId: any; zoneSubName: any; }) => ({
              userId: m.zoneSubId,
              name: m.zoneSubName
            })),
            isEditing: false,
          }));

          this.filteredList = [...this.zoneHeadMembersList];
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  handleOnSubmit(): void {
    if (this.zoneNameSelect == '' || this.zoneHeadSelect == null
      || this.zoneMemberSelect == null) {
      this.toastr.warning('Please fill all fields');
      return;
    }

    const membersPayload = this.zoneMemberSelect.map((member: { userId: any; name: any; }) => ({
      id: 0,
      zoneHeadId: this.zoneHeadSelect.zoneHeadId,
      zoneSubId: member.userId,
      zoneSubName: member.name,
      createdBy: this.sessionDtl.userName
    }));

    this.http.post(`${this.apiUrl}/zonal/add-update-zone-members-bulk`, membersPayload)
      .subscribe({
        next: (res: any) => {
          if (res.status === 'Success') {
            this.toastr.success(res.message);
            this.loadZoneHeadMembersList();
            //  this.getZoneMembersNonHeads();
            this.clearFields();
          } else if (res.status == 'Failed') {
            this.toastr.warning(res.message);
          }
        },
        error: (error) => {
          this.toastr.error('Something went wrong!');
          console.error(error);
        }
      });

  }

  handleOnRowDelete(headId: number): void {
    const confirmed = window.confirm('Are you sure want to delete members?');

    if (confirmed) {
      this.http.delete(`${this.apiUrl}/zonal/members-remove/${headId}`)
        .subscribe({
          next: (res: any) => {
            if (res.status == 'Success') {
              this.toastr.warning(res.message);
              this.loadZoneHeadMembersList();
              this.clearFields();
            }
          },
          error: (error) => {
            console.error(error);
          }
        });
    }
  }

  editRow(selectedRow: any): void {
    // Turn off editing for all other rows and revert changes if needed
    this.filteredList.forEach((row: any) => {
      if (row !== selectedRow && row.isEditing) {
        row.isEditing = false;
        if (row._original) {
          Object.assign(row, row._original); // revert changes
          delete row._original;
        }
      }
    });

    // Store a copy of the original data for rollback
    selectedRow._original = { ...selectedRow };
    selectedRow.isEditing = true;
  }

  cancelEdit(row: any): void {
    if (row._original) {
      Object.assign(row, row._original); // revert to original values
      delete row._original;
    }
    row.isEditing = false;
  }

  updateRow(row: any): void {
    // Optionally compare with _original before updating (for optimization)
    // const original = JSON.stringify(row._original || {});
    // const current = JSON.stringify(row);

    // if (original !== current) {
    //   // Make API call or any save logic here
    //   console.log('Changes detected. Proceed with update...');
    // } else {
    //   console.log('No changes. Skipping update.');
    // }

    // delete row._original;
    // row.isEditing = false;

    const membersPayload = row.selectedMembers.map((member: { userId: any; name: any; }) => ({
      id: 0,
      zoneHeadId: row.zoneHeadId,
      zoneSubId: member.userId,
      zoneSubName: member.name,
      createdBy: this.sessionDtl.userName
    }));

    // console.log('Update Click', membersPayload);

    const confirmed = window.confirm('Are you sure you want to edit members?');

    if (confirmed) {
      this.http.delete(`${this.apiUrl}/zonal/members-remove/${row.zoneHeadId}`)
        .subscribe({
          next: (res: any) => {
            if (res.status == 'Success') {
              // this.toastr.warning(res.message);
              // this.loadZoneHeadMembersList();
              // this.clearFields();


              this.http.post(`${this.apiUrl}/zonal/add-update-zone-members-bulk`, membersPayload)
                .subscribe({
                  next: (res: any) => {
                    if (res.status === 'Success') {
                      this.toastr.success(res.message);
                      this.loadZoneHeadMembersList();
                      //  this.getZoneMembersNonHeads();
                      this.clearFields();

                      delete row._original;
                      row.isEditing = false;
                    } else if (res.status == 'Failed') {
                      this.toastr.warning(res.message);
                    }
                  },
                  error: (error) => {
                    this.toastr.error('Something went wrong!');
                    console.error(error);
                  }
                });
            }
          },
          error: (error) => {
            console.error(error);
          }
        });
    }
  }

}
