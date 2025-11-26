import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { id } from '@swimlane/ngx-datatable';
import { error } from 'console';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-zonal',
  templateUrl: './zonal.component.html',
  styleUrls: ['./zonal.component.css']
})
export class ZonalComponent implements OnInit {
  ngOnInit(): void {
    // this.getDistrictHospitalTypeHospitals();
    this.loadUser();

    this.getAllZonalHeadList();
  }

  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
    private router: Router,
  ) { }

  private apiUrl = environment.apiUrl;
  sessionData = JSON.parse(sessionStorage.getItem('AppSession') || 'null')
  showZonalHeadUpdateModal: boolean = false;
  users: any[] = [];

  zonalHeadList: any[] = [];
  filteredZonalHeadList: any[] = [];
  limit = 10;

  zoneNameSelect: any = '';
  zoneHeadSelect: any = [];

  zoneNameModalSelect: any = '';
  zoneHeadModalSelect: any = [];

  modalFields: any = {};

  handleClearFields(): void {
    this.zoneHeadSelect = [];
    this.zoneNameSelect = [];
    this.zoneNameModalSelect = [];
    this.zoneHeadModalSelect = [];
  }

  loadUser(): void {
    this.http.get(`${this.apiUrl}/app/user/get-users/user/0`)
      .subscribe({
        next: (data: any) => {
          if (data.status == 'Success') {
            this.users = data.data;
            // console.log(this.users);
          }
        },
        error: (error: any) => {
          console.error(error);
        }
      });
  }

  getAllZonalHeadList(): void {
    this.http.get(`${this.apiUrl}/Zonal/head-list/0`)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.zonalHeadList = res.data;
            // console.log(res)
            this.filteredZonalHeadList = [...res.data];
          }
        },
        error: (error: any) => {
          console.error(error);
        }
      })
  }

  onHandleSubmit(): void {

    if (!this.zoneNameSelect || !this.zoneHeadSelect) {
      this.toastr.warning('Please select all fields!');
      return;
    }

    const payload = {
      id: 0,
      zoneName: this.zoneNameSelect,
      zoneHeadId: this.zoneHeadSelect.userId,
      createdBy: this.sessionData.userId,
    }

    this.http.post(`${this.apiUrl}/Zonal/add-head/`, payload)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.toastr.success(res.message);
            this.handleClearFields();
            this.getAllZonalHeadList();
          } else if (res.status == 'Failed')
            this.toastr.warning(res.message);
        },
        error: (error: any) => {
          console.error(error);
        }
      });
  }

  navigateZoneMembers(): void {
    this.router.navigate([`/home/manage-zone-members`]);
  }

  handleOnRowEdit(row: any) {
    this.showZonalHeadUpdateModal = true;

    this.zoneNameModalSelect = row.zoneName;
    this.zoneHeadModalSelect = this.users.find(u => u.userId === row.zoneHeadId);

    this.modalFields = {
      id: row.id
    }
  }

  handleOnRowDelete(id: number) {
    const confirm = window.confirm('Are you sure you want to delete zonal head?');

    if (confirm) {

      this.http.delete(`${this.apiUrl}/zonal/headsMember-remove/${id}`)
        .subscribe({
          next: (res: any) => {
            if (res.status === 'Success') {
              this.toastr.success(res.message);
              this.getAllZonalHeadList();
            }
          }, error: (err) => console.error(err)
        })
    }
  }

  closeModal(): void {
    this.showZonalHeadUpdateModal = false;
  }

  onUpdateClick(): void {
    const payload = {
      id: this.modalFields.id,
      zoneName: this.zoneNameModalSelect,
      zoneHeadId: this.zoneHeadModalSelect.userId,
      createdBy: this.sessionData.userId
    };

    this.http.post(`${this.apiUrl}/Zonal/add-head/`, payload)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.toastr.success(res.message);
            this.handleClearFields();
            this.getAllZonalHeadList();
            this.showZonalHeadUpdateModal = false;
          } else if (res.status == 'Failed')
            this.toastr.warning(res.message);
        },
        error: (error: any) => {
          console.error(error);
        }
      });
  }

}
