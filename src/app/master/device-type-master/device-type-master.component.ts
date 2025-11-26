import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

declare var bootstrap: any;

@Component({
  selector: 'app-device-type-master',
  templateUrl: './device-type-master.component.html',
  styleUrls: ['./device-type-master.component.css']
})
export class DeviceTypeMasterComponent implements OnInit {
  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ){}

  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    this.loadServiceTypes();
    this.loadList();
  }

  private apiUrl = environment.apiUrl;
  private session = sessionStorage.getItem("AppSession");

  serviceTypes: any[] =[]

  serviceTypeSelect: string = '';
  serviceTypeSelectEdit: string = '';
  
  deviceTypeId: number = 0;
  deviceTypeName: string = '';
  deviceTypeNameEdit: string = '';

  deviceTypeList: any[] = [];
  filteredList: any[] = [];
  limit: number = 10;

  loadServiceTypes() {
    this.http.get(`${this.apiUrl}/master/service-type?id=0`)
      .subscribe({
        next: (data: any) => {
          // if(data.length > 0)
          // console.log(data);
          this.serviceTypes = data.map((s: {  id: number; serviceTypeName: string;}) => ({
            id: s.id,
            serviceTypeName: s.serviceTypeName
          }));
          
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  loadList() {
    this.http.get(`${this.apiUrl}/master/device-type?id=0`)
      .subscribe({
        next: (data: any) => {
          this.deviceTypeList = data;
          this.filteredList = [...data];
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  updateFilter(event: Event) {
    const val = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredList = this.deviceTypeList.filter(row =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(val)
    );
  }

  hanldeOnSubmit() {
    if (!this.deviceTypeName || !this.serviceTypeSelect) {
      this.toastr.warning('Invalid Input');
      return;
    }

    let userIdCurrent = '';
    if(this.session){
      userIdCurrent = JSON.parse(this.session).userId;
    }

    const payload = {
      id: 0,
      serviceType: this.serviceTypeSelect,
      deviceName: this.deviceTypeName,
      userId: userIdCurrent
    }

    console.log(payload);

    this.http.post(`${this.apiUrl}/master/device-type`, payload)
      .subscribe({
        next: (resp: any) => {
          if (resp.status == 'Success') {
            this.toastr.success(resp.message);
            this.loadList();
            this.serviceTypeSelect = '';
            this.deviceTypeId = 0;
            this.deviceTypeName = '';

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
    this.http.get(`${this.apiUrl}/master/device-type?id=${id}`)
      .subscribe({
        next: (data: any) => {
          // if(data.length > 0)
          this.deviceTypeId = data[0].id;
          this.deviceTypeNameEdit = data[0].deviceName;
          this.serviceTypeSelectEdit = data[0].serviceType;
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  hanldeOnUpdate() {
      if (!this.serviceTypeSelectEdit || !this.deviceTypeNameEdit) {
        this.toastr.warning('Invalid Inputs');
        return;
      }
  
      let userIdCurrent = '';
      if(this.session){
        userIdCurrent = JSON.parse(this.session).userId;
      }
  
      const payload = {
      id: this.deviceTypeId,
      serviceType: this.serviceTypeSelectEdit,
      deviceName: this.deviceTypeNameEdit,
      userId: userIdCurrent
    }
  
      console.log(payload);
  
      this.http.post(`${this.apiUrl}/master/device-type`, payload)
        .subscribe({
          next: (resp: any) => {
            if (resp.status == 'Success') {
              this.toastr.success(resp.message);
              this.loadList();
              this.serviceTypeSelectEdit = '';
            this.deviceTypeId = 0;
            this.deviceTypeNameEdit = '';
  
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
