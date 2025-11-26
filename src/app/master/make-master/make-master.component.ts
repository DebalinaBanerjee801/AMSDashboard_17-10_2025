import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

declare var bootstrap: any;

@Component({
  selector: 'app-make-master',
  templateUrl: './make-master.component.html',
  styleUrls: ['./make-master.component.css']
})
export class MakeMasterComponent implements OnInit {
  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    this.loadServiceTypes();
    this.loadDeviceTypes();
    this.loadList();
  }

  private apiUrl = environment.apiUrl;
  private session = sessionStorage.getItem("AppSession");

  serviceTypes: any[] = [];
  deviceTypes: any[] = [];

  serviceTypeSelect: string = '';
  serviceTypeSelectEdit: string = '';

  deviceTypeSelect: string = '';
  deviceTypeSelectEdit: string = '';

  makeId: number = 0;
  makeName: string = '';
  makeNameEdit: string = '';

  makeList: any[] = [];
  filteredList: any[] = [];
  limit: number = 10;

  loadServiceTypes() {
    this.http.get(`${this.apiUrl}/master/service-type?id=0`)
      .subscribe({
        next: (data: any) => {
          this.serviceTypes = data.map((s: { id: number; serviceTypeName: string; }) => ({
            id: s.id,
            serviceTypeName: s.serviceTypeName
          }));

        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  loadDeviceTypes() {
    this.http.get(`${this.apiUrl}/master/device-type?id=0`)
      .subscribe({
        next: (data: any) => {
          this.deviceTypes = data.map((s: { id: number; deviceName: string; }) => ({
            id: s.id,
            deviceTypeName: s.deviceName
          }));

        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  loadList() {
    this.http.get(`${this.apiUrl}/master/make?id=0`)
      .subscribe({
        next: (data: any) => {
          this.makeList = data;
          this.filteredList = [...data];
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  updateFilter(event: Event) {
    const val = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredList = this.makeList.filter(row =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(val)
    );
  }

  ////

  hanldeOnSubmit() {
    if (!this.serviceTypeSelect || !this.deviceTypeSelect || !this.makeName) {
      this.toastr.warning('Invalid Input');
      return;
    }

    let userIdCurrent = '';
    if (this.session) {
      userIdCurrent = JSON.parse(this.session).userId;
    }

    const payload = {
      id: 0,
      serviceType: this.serviceTypeSelect,
      deviceType: this.deviceTypeSelect,
      makeName: this.makeName,
      userId: userIdCurrent
    }

    console.log(payload);

    this.http.post(`${this.apiUrl}/master/make`, payload)
      .subscribe({
        next: (resp: any) => {
          if (resp.status == 'Success') {
            this.toastr.success(resp.message);
            this.loadList();
            this.makeId = 0;
            this.serviceTypeSelect = '';
            this.deviceTypeSelect = '';
            this.makeName = '';
          }
          else
            this.toastr.warning('Unsuccessful, try again!');
        }, error: (error) => {
          console.error(error);
          this.toastr.error('something went wrong!');
        }
      })
  }

  onEditRow(id: number) {
    this.http.get(`${this.apiUrl}/master/make?id=${id}`)
      .subscribe({
        next: (data: any) => {
          // if(data.length > 0)
          this.makeId = data[0].id;
          this.serviceTypeSelectEdit = data[0].serviceType;
          this.deviceTypeSelectEdit = data[0].deviceType;
          this.makeNameEdit = data[0].makeName;
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  hanldeOnUpdate() {
    if (!this.serviceTypeSelectEdit || !this.deviceTypeSelectEdit || !this.makeNameEdit) {
      this.toastr.warning('Invalid Input');
      return;
    }

    let userIdCurrent = '';
    if (this.session) {
      userIdCurrent = JSON.parse(this.session).userId;
    }

    const payload = {
      id: this.makeId,
      serviceType: this.serviceTypeSelectEdit,
      deviceType: this.deviceTypeSelectEdit,
      makeName: this.makeNameEdit,
      userId: userIdCurrent
    }

    console.log(payload);

    this.http.post(`${this.apiUrl}/master/make`, payload)
      .subscribe({
        next: (resp: any) => {
          if (resp.status == 'Success') {
            this.toastr.success(resp.message);
            this.loadList();

            this.makeId = 0;
            this.serviceTypeSelectEdit = '';
            this.deviceTypeSelectEdit = '';
            this.makeName = '';

            const modalEl = document.getElementById('exampleModal');
            if (modalEl) {
              const modalInstance = bootstrap.Modal.getInstance(modalEl);
              if (modalInstance) {
                modalInstance.hide();
              }
            }

          }
          else
            this.toastr.warning('Unsuccessful, try again!');
        }, error: (error) => {
          console.error(error);
          this.toastr.error('something went wrong!');
        }
      })

  }


}
