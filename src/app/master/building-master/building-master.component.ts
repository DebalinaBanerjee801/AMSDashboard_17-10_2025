import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { error } from 'console';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

declare var bootstrap: any;

@Component({
  selector: 'app-building-master',
  templateUrl: './building-master.component.html',
  styleUrls: ['./building-master.component.css']
})
export class BuildingMasterComponent implements OnInit {

  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) { }

  private session = sessionStorage.getItem("AppSession");

  private apiUrl = environment.apiUrl;

  hospitals: any;
  building: any;
  buildingId: number = 0;
  hospitalSelect: any;

  hospitalEditSelect: any;
  buildingEdit: any;

  buildingMasterList: any[] = [];
  filteredList: any[] = [];
  limit: number = 10;

  ngOnInit(): void {
    this.loadHospitals();
    this.loadList();
  }

  loadList() {
    this.http.get(`${this.apiUrl}/master/building?id=0`)
      .subscribe({
        next: (data: any) => {
          // if(data.length > 0)
          this.buildingMasterList = data;
          this.filteredList = [...data];
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  loadHospitals(): void {
    this.http.get(`${this.apiUrl}/Hospital?id=0`)
      .subscribe((data: any) => {
        if (data.length > 0)
          this.hospitals = data;
        // console.log(this.hospitals);
      }, error => {
        if (error.status >= 400) {
          this.toastr.error('Error loading Hospitals');
          console.error(error.error);
        }
      });
  }

  TestConsole(): void {
    console.log(this.hospitalSelect);
  }

  updateFilter(event: Event) {
    const val = (event.target as HTMLInputElement).value.toLowerCase();
    // simple global filter: checks all values
    this.filteredList = this.buildingMasterList.filter(row =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(val)
    );
  }

  hanldeOnSubmit() {
    if (!this.hospitalSelect || !this.building) {
      this.toastr.warning('Invalid Inputs');
      return;
    }

    let userIdCurrent = '';
    if(this.session){
      userIdCurrent = JSON.parse(this.session).userId;
    }

    const payload = {
      id: 0,
      hospitalId: this.hospitalSelect,
      buildingName: this.building,
      userId: userIdCurrent
    }

    console.log(payload);

    this.http.post(`${this.apiUrl}/master/building`, payload)
      .subscribe({
        next: (resp: any) => {
          if (resp.status == 'Success') {
            this.toastr.success(resp.message);
            this.loadList();
            this.hospitalSelect = '';
            this.building = '';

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
    this.http.get(`${this.apiUrl}/master/building?id=${id}`)
      .subscribe({
        next: (data: any) => {
          // if(data.length > 0)
          this.buildingId = data[0].id;
          this.hospitalEditSelect = data[0].hospitalId;
          this.buildingEdit = data[0].buildingName;
        },
        error: (error) => {
          console.error(error);
        }
      })
  }

  // onDeleteRow(id: number) {
  //   const confirmed = window.confirm(`Are you sure you want to delete?`);

  //   if (confirmed) {
  //     this.http.delete(`${this.apiUrl}/master/building?id=${id}`)
  //       .subscribe({
  //         next: (resp: any) => {
  //           if (resp.status == 'Success') {
  //             this.toastr.success(resp.message);
  //             this.loadList();
  //           }
  //           else
  //             this.toastr.warning('Unsuccessful, try again!');
  //         }, error: (error) => {
  //           console.error(error);
  //           this.toastr.error('something went wrong!');
  //         }
  //       })
  //   }
  // }

  hanldeOnUpdate() {
    if (!this.hospitalEditSelect || !this.buildingEdit) {
      this.toastr.warning('Invalid Inputs');
      return;
    }

    let userIdCurrent = '';
    if(this.session){
      userIdCurrent = JSON.parse(this.session).userId;
    }

    const payload = {
      id: this.buildingId,
      hospitalId: this.hospitalEditSelect,
      buildingName: this.buildingEdit,
      userId: userIdCurrent
    }

    console.log(payload);

    this.http.post(`${this.apiUrl}/master/building`, payload)
      .subscribe({
        next: (resp: any) => {
          if (resp.status == 'Success') {
            this.toastr.success(resp.message);
            this.loadList();
            this.buildingId = 0;
            this.hospitalEditSelect = '';
            this.buildingEdit = '';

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
