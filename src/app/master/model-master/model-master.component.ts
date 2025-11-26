import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

declare var bootstrap: any;

@Component({
  selector: 'app-model-master',
  templateUrl: './model-master.component.html',
  styleUrls: ['./model-master.component.css']
})
export class ModelMasterComponent implements OnInit{
  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    this.loadServiceTypes();
    this.loadDeviceTypes();
    this.loadMakeTypes();
    this.loadList();
  }

  private apiUrl = environment.apiUrl;
  private session = sessionStorage.getItem("AppSession");

  serviceTypes: any[] = [];
  deviceTypes: any[] = [];
  makeTypes: any[] = []

  serviceTypeSelect: string = '';
  serviceTypeSelectEdit: string = '';

  deviceTypeSelect: string = '';
  deviceTypeSelectEdit: string = '';

  makeTypeSelect: string = '';
  makeTypeSelectEdit: string = '';

  modelId: number = 0;
  modelName: string = '';
  modelNameEdit: string = '';

  modelList: any[] = [];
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

  loadMakeTypes() {
    this.http.get(`${this.apiUrl}/master/make?id=0`)
      .subscribe({
        next: (data: any) => {
          this.makeTypes = data.map((m: { id: number; makeName: string; }) => ({
            id: m.id,
            makeName: m.makeName
          }));

        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  loadList() {
    this.http.get(`${this.apiUrl}/master/model?id=0`)
      .subscribe({
        next: (data: any) => {
          this.modelList = data;
          this.filteredList = [...data];
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  updateFilter(event: Event) {
    const val = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredList = this.modelList.filter(row =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(val)
    );
  }

  /////////

  hanldeOnSubmit() {
    if (!this.serviceTypeSelect || !this.deviceTypeSelect || !this.makeTypeSelect || !this.modelName) {
      this.toastr.warning('Invalid Input');
      return;
    }

    let userIdCurrent = '';
    if (this.session) {
      userIdCurrent = JSON.parse(this.session).userId;
    }

    const payload = {
      id: 0,
      serviceTypeName: this.serviceTypeSelect,
      deviceTypeName: this.deviceTypeSelect,
      makeName: this.makeTypeSelect,
      modelName: this.modelName,
      userId: userIdCurrent
    }

    console.log(payload);

    this.http.post(`${this.apiUrl}/master/model`, payload)
      .subscribe({
        next: (resp: any) => {
          if (resp.status == 'Success') {
            this.toastr.success(resp.message);
            this.loadList();
            this.modelId = 0;
            this.serviceTypeSelect = '';
            this.deviceTypeSelect = '';
            this.makeTypeSelect = '';
            this.modelName = '';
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
    this.http.get(`${this.apiUrl}/master/model?id=${id}`)
      .subscribe({
        next: (data: any) => {
          // if(data.length > 0)
          this.modelId = data[0].id;
          this.serviceTypeSelectEdit = data[0].serviceTypeName;
          this.deviceTypeSelectEdit = data[0].deviceTypeName;
          this.makeTypeSelectEdit = data[0].makeName;
          this.modelNameEdit = data[0].modelName;
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  hanldeOnUpdate() {
    if (!this.serviceTypeSelectEdit || !this.deviceTypeSelectEdit || !this.makeTypeSelectEdit || !this.modelNameEdit) {
      this.toastr.warning('Invalid Input');
      return;
    }

    let userIdCurrent = '';
    if (this.session) {
      userIdCurrent = JSON.parse(this.session).userId;
    }

    const payload = {
      id: this.modelId,
      serviceTypeName: this.serviceTypeSelectEdit,
      deviceTypeName: this.deviceTypeSelectEdit,
      makeName: this.makeTypeSelectEdit,
      modelName: this.modelNameEdit,
      userId: userIdCurrent
    }

    console.log(payload);

    this.http.post(`${this.apiUrl}/master/model`, payload)
      .subscribe({
        next: (resp: any) => {
          if (resp.status == 'Success') {
            this.toastr.success(resp.message);
            this.loadList();

            this.modelId = 0;
            this.serviceTypeSelectEdit = '';
            this.deviceTypeSelectEdit = '';
            this.makeTypeSelectEdit = '';
            this.modelName = '';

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
