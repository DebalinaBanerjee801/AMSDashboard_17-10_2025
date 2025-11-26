import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';

declare var bootstrap: any;

@Component({
  selector: 'app-service-type-master',
  templateUrl: './service-type-master.component.html',
  styleUrls: ['./service-type-master.component.css']
})
export class ServiceTypeMasterComponent implements OnInit {
constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    this.loadList();
  }

  private session = sessionStorage.getItem("AppSession");
  private apiUrl = environment.apiUrl;

  serviceTypeId: number = 0;
  serviceTypeName: string = '';
  serviceTypeNameEdit: string = '';

  serviceTypeList: any[] = [];
  filteredList: any[] = [];
  limit: number = 10;

  loadList() {
    this.http.get(`${this.apiUrl}/master/service-type?id=0`)
      .subscribe({
        next: (data: any) => {
          // if(data.length > 0)
          this.serviceTypeList = data;
          this.filteredList = [...data];
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  updateFilter(event: Event) {
    const val = (event.target as HTMLInputElement).value.toLowerCase();
    // simple global filter: checks all values
    this.filteredList = this.serviceTypeList.filter(row =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(val)
    );
  }

  hanldeOnSubmit() {
    if (!this.serviceTypeName) {
      this.toastr.warning('Invalid Input');
      return;
    }

    let userIdCurrent = '';
    if(this.session){
      userIdCurrent = JSON.parse(this.session).userId;
    }

    const payload = {
      id: 0,
      serviceTypeName: this.serviceTypeName,
      userId: userIdCurrent
    }

    console.log(payload);

    this.http.post(`${this.apiUrl}/master/service-type`, payload)
      .subscribe({
        next: (resp: any) => {
          if (resp.status == 'Success') {
            this.toastr.success(resp.message);
            this.loadList();
            this.serviceTypeId = 0;
            this.serviceTypeName = '';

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
    this.http.get(`${this.apiUrl}/master/service-type?id=${id}`)
      .subscribe({
        next: (data: any) => {
          // if(data.length > 0)
          this.serviceTypeId = data[0].id;
          this.serviceTypeNameEdit = data[0].serviceTypeName;
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  hanldeOnUpdate() {
      if (!this.serviceTypeNameEdit) {
        this.toastr.warning('Invalid Inputs');
        return;
      }
  
      let userIdCurrent = '';
      if(this.session){
        userIdCurrent = JSON.parse(this.session).userId;
      }
  
      const payload = {
      id: this.serviceTypeId,
      serviceTypeName: this.serviceTypeNameEdit,
      userId: userIdCurrent
    }
  
      console.log(payload);
  
      this.http.post(`${this.apiUrl}/master/service-type`, payload)
        .subscribe({
          next: (resp: any) => {
            if (resp.status == 'Success') {
              this.toastr.success(resp.message);
              this.loadList();
              this.serviceTypeId = 0;
              this.serviceTypeNameEdit = '';
  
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
