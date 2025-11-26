import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

declare var bootstrap: any;

@Component({
  selector: 'app-department-master',
  templateUrl: './department-master.component.html',
  styleUrls: ['./department-master.component.css']
})
export class DepartmentMasterComponent implements OnInit {
  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) { }

  private session = sessionStorage.getItem("AppSession");

  ngOnInit(): void {
   this.loadList();
  }

  private apiUrl = environment.apiUrl;

  departmentName: any;
  departmentId: any = 0;
  addDetails: any;

  departmentNameEdit: any;
  addDetailsEdit: any;

  departmentList: any[] = [];
  filteredList: any[] = [];
  limit: number = 10;
  
  loadList() {
    this.http.get(`${this.apiUrl}/master/department?id=0`)
      .subscribe({
        next: (data: any) => {
          // if(data.length > 0)
          this.departmentList = data;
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
    this.filteredList = this.departmentList.filter(row =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(val)
    );
  }

  hanldeOnSubmit() {
    if (!this.departmentName) {
      this.toastr.warning('Invalid Input');
      return;
    }

    let userIdCurrent = '';
    if(this.session){
      userIdCurrent = JSON.parse(this.session).userId;
    }

    const payload = {
      id: 0,
      departmentName: this.departmentName,
      description: this.addDetails,
      userId: userIdCurrent
    }

    console.log(payload);

    this.http.post(`${this.apiUrl}/master/department`, payload)
      .subscribe({
        next: (resp: any) => {
          if (resp.status == 'Success') {
            this.toastr.success(resp.message);
            this.loadList();
            this.departmentName = '';
            this.departmentId = 0;
            this.addDetails = '';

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
    this.http.get(`${this.apiUrl}/master/department?id=${id}`)
      .subscribe({
        next: (data: any) => {
          // if(data.length > 0)
          this.departmentId = data[0].id;
          this.departmentNameEdit = data[0].departmentName;
          this.addDetailsEdit = data[0].description;
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  hanldeOnUpdate() {
      if (!this.departmentNameEdit) {
        this.toastr.warning('Invalid Inputs');
        return;
      }
  
      let userIdCurrent = '';
      if(this.session){
        userIdCurrent = JSON.parse(this.session).userId;
      }
  
      const payload = {
      id: this.departmentId,
      departmentName: this.departmentNameEdit,
      description: this.addDetailsEdit,
      userId: userIdCurrent
    }
  
      console.log(payload);
  
      this.http.post(`${this.apiUrl}/master/department`, payload)
        .subscribe({
          next: (resp: any) => {
            if (resp.status == 'Success') {
              this.toastr.success(resp.message);
              this.loadList();
              this.departmentId = 0;
              this.departmentNameEdit = '';
              this.addDetailsEdit = '';
  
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
