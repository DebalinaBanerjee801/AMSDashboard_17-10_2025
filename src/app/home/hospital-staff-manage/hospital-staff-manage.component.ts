import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { error } from 'console';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-hospital-staff-manage',
  templateUrl: './hospital-staff-manage.component.html',
  styleUrls: ['./hospital-staff-manage.component.css']
})
export class HospitalStaffManageComponent implements OnInit {
  ngOnInit(): void {
    this.getStaffs();
    this.getHospitalDetails();
    this.getDepartments();
    this.getStaffList();
  }

  private apiUrl = environment.apiUrl;
  private sessionDtl = JSON.parse(sessionStorage.getItem('AppSession') || '');
  
  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) {}

  staffList: any = [];
  filteredList: any = [];
  limit = 5;
  
  staffs: any = [];
  districts: any = [];
  hospitalTypes: any = [];
  hospitals: any = [];
  hospitalsOrg: any = [];
  departments: any = [];

  staffIdSelect: any = 0;
  districtIdSelect: any = null;
  hospitalTypeIdSelect: any = null;
  hospitalIdSelect: any = null;
  departmentIdSelect: any = null;

  staffIdSelectModal: any = 0;
  hospitalIdSelectModal: any = null;
  departmentIdSelectModal: any = null;

  staffListId: number = 0;

  showStaffUpdateModel: boolean = false;

  getStaffs(): void {
    this.http.get(`${this.apiUrl}/app/user/get-users/staff/0`)
    .subscribe({
      next: (res: any) => {
        if(res.status === 'Success'){
          this.staffs = res.data.map((item: any) => ({
            staffId: item.userId,
            staffName: item.name,
          }));
        }
      }, error: (err) => console.error(err)
    })
  }

  clearFields() : void {
    this.staffIdSelect = 0;
    this.districtIdSelect = null;
    this.hospitalTypeIdSelect = null;
    this.hospitalIdSelect = null;
    this.departmentIdSelect  = null;
  }

  getHospitalDetails(): void {
    this.http.get(`${this.apiUrl}/app/Hospital/district-type-hospital`)
    .subscribe({
      next: (res: any) => {
        if(res.status === 'Success'){
          const { districts, hospitalTypes, hospitals } = res.data;
          this.districts = districts;
          this.hospitalTypes = hospitalTypes;
          this.hospitals = hospitals;
          this.hospitalsOrg = hospitals;
        }
      }, error: (err) => console.error(err)
    })
  }

  filterHospital(): void {
    let filtered = [...this.hospitalsOrg];

    if (this.districtIdSelect && this.districtIdSelect.length > 0) {
      filtered = filtered.filter(d => this.districtIdSelect.includes(d.districtId));
    }

    if (this.hospitalTypeIdSelect && this.hospitalTypeIdSelect.length > 0) {
      filtered = filtered.filter(h =>
        this.hospitalTypeIdSelect.includes(h.typeId)
      );
    }
    this.hospitals = filtered;
  }

  getDepartments(): void {
    this.http.get(`${this.apiUrl}/master/department?id=0`)
    .subscribe({
      next: (res: any) => {
        if(res.length > 0){
          this.departments = res;
        }
      }, error: (err) => console.error(err)
    })
  }

  handleOnSubmit(): void {
    // console.log(this.staffIdSelect);
    // console.log(this.hospitalIdSelect);
    // console.log(this.departmentIdSelect);
    if(!this.staffIdSelect || !this.hospitalIdSelect || !this.departmentIdSelect) {
      this.toastr.warning('Please select all fields.');
      return;
    }

    const payload = {
      id: 0,
      staffId: this.staffIdSelect,
      hospitalId: this.hospitalIdSelect,
      departmentId: this.departmentIdSelect,
      deviceTypeId: 0,
      CreatedBy: this.sessionDtl.userId
    }

    console.log(payload);

    this.http.post(`${this.apiUrl}/app/user/assign-staff-hospital`, payload)
    .subscribe({
      next: (res: any) => {
        if(res.status === 'Success'){
          this.toastr.success(res.message);
          this.getStaffList();
          this.clearFields();
        }
      }, error: (err) => console.error(err)
    });
  }

  getStaffList(): void {
    this.http.get(`${this.apiUrl}/app/user/staff-details`)
    .subscribe({
      next: (res: any) => {
        if(res.status === 'Success'){
          this.staffList = res.data;
          console.log('Staff List', this.staffList);
          this.filteredList = [... this.staffList];
          // console.log('sada', this.filteredList);
        }
      }, error: (err) => console.error(err)
    })
  }

  OnRowEditClick(row: any): void {
    this.showStaffUpdateModel = true;

    this.staffListId = row.id;
    this.staffIdSelectModal = row.staffId
    this.staffIdSelectModal = row.staffId;
    this.hospitalIdSelectModal = row.hospitalId;
    this.departmentIdSelectModal = row.departmentId;
  }

  closeModal(): void {
    this.showStaffUpdateModel = false;
  }

  onUpdateClick(): void {
    const payload = {
      id: this.staffListId,
      staffId: this.staffIdSelectModal,
      hospitalId: this.hospitalIdSelectModal,
      departmentId: this.departmentIdSelectModal,
      deviceTypeId: 0,
      CreatedBy: this.sessionDtl.userId
    }

    console.log(payload);

    this.http.post(`${this.apiUrl}/app/user/assign-staff-hospital`, payload)
    .subscribe({
      next: (res: any) => {
        if(res.status === 'Success'){
          this.toastr.success(res.message);
          this.getStaffList();
          this.clearFields();
          this.showStaffUpdateModel = false;
        }
      }, error: (err) => console.error(err)
    });
  }

  OnRowDeleteClick(id: number): void {
    const confirm = window.confirm('Are you sure, you want to delete this row?');

    if(confirm){

      this.http.delete(`${this.apiUrl}/app/staff-detail-delete`)
      .subscribe({
        next: (res: any) => {
          if(res.status === 'Success'){
            this.toastr.success(res.message);
            this.getStaffList();
          }
        },
        error: (err) => console.error(err)
      })
    }
  }

}
