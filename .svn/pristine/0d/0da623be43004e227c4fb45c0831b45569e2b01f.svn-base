
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';

declare var $: any;
declare var bootstrap: any;

interface UserAllocation {
  id: number;
  currHospitalId: number;
  currHospitalName: string;
  currHospitalCode: string;
  districtId: number;
  districtName: string;
  typeId: number;
  typeName: string;
  userId: number;
  userName: string;
  visitDate: string;
  description: string;
  prevHospitalId: number;
  prevHospitalName: string;
  prevHospitalCode: string;
  createdDate: string;
  createdBy: string;
  updatedDate: string;
  updatedBy: string;
}

@Component({
  selector: 'app-user-allocated-time-slot',
  templateUrl: './user-allocated-time-slot.component.html',
  styleUrls: ['./user-allocated-time-slot.component.css']
})


export class UserAllocatedTimeSlotComponent { 
  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
  ) { };

  private baseUrl: string = environment.apiUrl;

  userList: { userId: number; userName: string; }[] = [];

  // Form Fields 
  userAllocated: any = {
    id: '0',
    currHospitalId: '0',
    currHospitalName: '',
    userId: '0',
    userName: '',
    date: new Date().toISOString().split('T')[0],
    prevHospitalId: '0',
    prevHospitalName: 'NA',
    createdDate: '',
    createdBy: 'ADMIN'
  }

  districts: any = [];
  hospitalMastOriginal: any[] = [];

  hospitalMast: {
    hospitalId: number, districtId: number,
    typeId: number, hospitalName: string, hospitalCode: string
  }[] = []

  hospitalTypes: any = []

  userSelected: any = {};
  districtSelected: any[] = [];
  hospitalTypeSelected: any[] = [];
  hospitalsSelected: any[] = [];
  hospitalsCodeSelected: any[] = [];
  jobDescription: string = '';
  visitDate = new Date().toISOString().split('T')[0];
  setPrevCurrHospitalId: number = 0;

  newUserAllocatedFields: UserAllocation[] = [];

  userAllocatedList: any[] = [];
  filteredList: any[] = [];
  limit = 10;

  editableUserAllocated: any = {}

  fromDateFilter: string = new Date().toISOString().split('T')[0];
  toDateFilter: string = new Date().toISOString().split('T')[0];

  ngOnInit(): void {
    this.loadUserDropDown();
    this.loadUserAllocatedList();
    this.loadDistricts();
    this.loadHospitalType();
    this.loadHospitalMasterList();
  }

  loadDistricts(): any {
    this.http.get(`${this.baseUrl}/District/Getdistrict?id=0`)
      .subscribe((data: any) => {
        if (data.length > 0)
          this.districts = data;
      }, error => {
        if (error.status >= 400) {
          this.toastr.error('Error loading Districts');
          console.error(error.error);
        }
      })
  }

  loadHospitalType(): any {
    this.http.get(`${this.baseUrl}/Hospital/Type?id=0`)
      .subscribe((data: any) => {
        if (data.length > 0)
          this.hospitalTypes = data;
      }, error => {
        if (error.status >= 400) {
          this.toastr.error('Error loading Type');
          console.error(error.error);
        }
      });
  }

  loadHospitalMasterList(): any {

    this.http.get(`${this.baseUrl}/Hospital?id=0`)
      .subscribe((data: any) => {
        if (data.length > 0)
          this.hospitalMastOriginal = data;
        this.hospitalMast = [];
        this.hospitalMast = [...this.hospitalMastOriginal];
      }, error => {
        if (error.status >= 400) {
          this.toastr.error('Error loading Hospitals');
          console.error(error.error);
        }
      });
  }

  FilterHospitals(): void {
    // debugger;
    let filtered = [...this.hospitalMastOriginal];

    // district filter
    if (this.districtSelected && this.districtSelected.length > 0) {
      const selectedDistrictIds = this.districtSelected.map(d => d.districtId);
      filtered = filtered.filter(h =>
        selectedDistrictIds.includes(h.districtId)
      );
    }

    // hospital type filter
    if (this.hospitalTypeSelected && this.hospitalTypeSelected.length > 0) {
      const selectedTypeIds = this.hospitalTypeSelected.map(t => t.typeId);
      filtered = filtered.filter(h =>
        selectedTypeIds.includes(h.typeId)
      );
    }

    this.hospitalMast = filtered;
  }

  // SetHospitalCodes() {
  //   // console.log('Hospitals Selected: ', this.hospitalsSelected);
  //   this.hospitalsCodeSelected = this.hospitalsSelected.map(h => ({
  //     name: h.hospitalName,
  //     code: h.hospitalCode
  //   }));

  //   this.hospitalsCodeDisplay = this.hospitalsCodeSelected
  //     .map(h => `${h.name}: ${h.code}`)
  //     .join(', ');
  // }

  // resetUser(): void {
  //   this.userAllocated = {
  //     id: '0',
  //     currHospitalId: '0',
  //     currHospitalName: '',
  //     userId: '0',
  //     userName: '',
  //     date: new Date().toISOString().split('T')[0],
  //     prevHospitalId: '0',
  //     prevHospitalName: 'NA',
  //     createdDate: '',
  //     createdBy: 'ADMIN'
  //   };
  // }

  resetFields(): any {
    // Reset Fields Below
    this.hospitalsSelected = [];
    this.districtSelected = [];
    this.hospitalTypeSelected = [];
    this.hospitalsCodeSelected = [];
    this.jobDescription = '';
    this.visitDate = new Date().toISOString().split('T')[0];
    this.newUserAllocatedFields = [];
    this.userSelected = null;
  }

  loadUserDropDown(): void {
    this.http.get(`${this.baseUrl}/User/GetUserListParam/User/0`).subscribe((data: any) => {
      if (data.length > 0) {

        this.userList = data;
        console.log(this.userList);
      }
    }, error => {
      if (error.status >= 400) {
        console.error(error.error);
      }
    });
  };

  loadUserAllocatedList(): void {
    this.http.get<any[]>(`${this.baseUrl}/UserAllocatedList?id=0`)
      .subscribe((res: any) => {
        this.userAllocatedList = res;
        this.filteredList = [...res];
        console.log('User Allocated list', this.userAllocatedList);
      }, error => {
        if (error.status >= 400) {
          console.error(error.error);
        }
      });
  }

  updateFilter(event: Event) {
    const val = (event.target as HTMLInputElement).value.toLowerCase();
    // simple global filter: checks all values
    this.filteredList = this.userAllocatedList.filter(row =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(val)
    );
  }

  getUserAllocatedRow(id: number): void {
    this.http.get(`${this.baseUrl}/UserAllocatedList?id=${id}`).subscribe((res: any) => {

      if (res.length > 0) {
        this.editableUserAllocated = { ...res[0], rowId: id };
        this.editableUserAllocated.visitDate = res[0].visitDate ? res[0].visitDate.split('T')[0] : '';
        this.setPrevCurrHospitalId = res[0].currHospitalId;
      }
      else
        console.error(res);

    }, error => {
      if (error.status >= 400) {
        console.error(error.error);
      }
    });
  }

  // Assign the previous value before updating
  onCurrHospitalChange(newVal: string): void {
    const currHospital = this.hospitalMast
      .find(h => h.hospitalId == this.editableUserAllocated.currHospitalId);

    if (currHospital) {
      this.editableUserAllocated.currHospitalName = currHospital.hospitalName;
      this.editableUserAllocated.currHospitalCode = currHospital.hospitalCode;
    }

    // Taking the prevHospitalId From before
    this.editableUserAllocated.prevHospitalId = this.setPrevCurrHospitalId;

    const prevHospital = this.hospitalMast
      .find(h => h.hospitalId === this.editableUserAllocated.prevHospitalId);

    if (prevHospital) {
      this.editableUserAllocated.prevHospitalName = prevHospital.hospitalName;
      this.editableUserAllocated.prevHospitalCode = prevHospital.hospitalCode;
    }

    console.log('Change event: ', this.editableUserAllocated);
  }

  // Inser Update Below
  // addUpdateUserAllocatedTimeSlot(submitType: string): void {
  //   //Validation Below

  //   if (submitType === 'Add') {
  //     const payload = {
  //       ...this.userAllocated,
  //       userName: this.userList.find(u => u.userID == this.userAllocated.userId)?.name,
  //       currHospitalName: this.hospitals.find(h => h.hospital_ID == this.userAllocated.currHospitalId)?.name_of_Hospital,
  //       createdBy: 'Admin', procType: 'In'
  //     };

  //     // Below **
  //     this.http.post(`${this.baseUrl}/AddUpUserAllocaledTimeSlot`, payload).subscribe((res: any) => {
  //       if (res[0]?.status === 'Success') {
  //         this.toastr.success(res[0].errorMsg);
  //         this.resetUser();
  //         this.loadUserAllocatedList();
  //       } else if (res[0]?.status === 'Failed') {
  //         this.toastr.warning(res[0].errorMsg);
  //       } else {
  //         this.toastr.error('Unexpected error');
  //         console.error(res[0]?.errorMsg);
  //       }
  //     },
  //       error => {
  //         if (error.status >= 400) {
  //           this.toastr.error('Failed, Try again.');
  //           console.error(error.error);
  //         }
  //       }
  //     );

  //   } else if (submitType === 'Edit') {
  //     if (this.editableUserAllocated.currHospitalName == this.editableUserAllocated.prevHospitalName) {
  //       this.toastr.warning('Current and Previous hospital can not be same!');
  //       return;
  //     }

  //     const payload = {
  //       ...this.editableUserAllocated,
  //       updatedBy: 'Admin', procType: 'Up'
  //     };

  //     this.http.post(`${this.baseUrl}/AddUpUserAllocaledTimeSlot`, payload).subscribe((res: any) => {
  //       if (res[0].status == 'Success') {
  //         this.toastr.success(res[0].errorMsg);
  //         this.loadUserAllocatedList();
  //         const modalEl = document.getElementById('UserTimeAllocatedModel');
  //         if (modalEl) {
  //           const modalInstance = bootstrap.Modal.getInstance(modalEl);
  //           if (modalInstance) {
  //             modalInstance.hide();
  //           }
  //         }
  //       }
  //       else if ((res[0].status == 'Failed')) {
  //         console.error(res[0].errorMsg);
  //       }
  //       else {
  //         console.error(res[0].errorMsg);
  //       }
  //     }, error => {
  //       if (error.status >= 400) {
  //         console.error(error.error);
  //       }
  //     });
  //   }
  // }

  // Adding To Hospital Table

  AddEditAllocatedSlot(submiteType: string): void {
    const now = new Date().toISOString();
    const admin = 'ADMIN';

    if (submiteType === 'Add') {
      this.newUserAllocatedFields = [];
      this.hospitalsSelected.forEach(hospital => {
        const newAllocation: UserAllocation = {
          id: 0,
          currHospitalId: hospital.hospitalId,
          currHospitalName: hospital.hospitalName,
          currHospitalCode: hospital.hospitalCode,
          districtId: hospital.districtId,
          districtName: this.districts.find((d: { districtId: any; }) => d.districtId === hospital.districtId)?.districtName || '',
          typeId: hospital.typeId,
          typeName: this.hospitalTypes.find((t: { typeId: any; }) => t.typeId === hospital.typeId)?.typeName || '',
          userId: this.userSelected.userId,
          userName: this.userSelected.userName,
          visitDate: this.visitDate,
          description: this.jobDescription,
          prevHospitalId: 0,
          prevHospitalName: 'NA',
          prevHospitalCode: 'NA',
          createdDate: now,
          createdBy: admin,
          updatedDate: now,
          updatedBy: '',
        };

        this.newUserAllocatedFields.push(newAllocation);
      });

      if (this.newUserAllocatedFields.length === 0) {
        this.toastr.warning('Please select all field(s).');
        return;
      }

      const payload = this.newUserAllocatedFields;
      this.http.post(`${this.baseUrl}/add-user-allocations`, payload)
        .subscribe({
          next: (response: any) => {
            if (response[0].status == 'Success') {
              this.toastr.success(response[0].errorMsg);
              this.resetFields()

              this.loadUserAllocatedList();
              this.loadHospitalMasterList();

            } else if (response[0].status == 'Failed')
              this.toastr.warning(response[0].errorMsg);
          },
          error: (error) => {
            this.toastr.error('Failed to add slots.');
            console.error('Error:', error);
          }
        });
    }

    else if (submiteType === 'Edit') {

      // console.log('Before Updated click editable', this.editableUserAllocated);
      let updatePayload = {};
      // debugger;
      this.editableUserAllocated.userName = this.userList
        .find(u => u.userId == this.editableUserAllocated.userId)?.userName;

      const payload: UserAllocation = {
        id: this.editableUserAllocated.id,
        currHospitalId: this.editableUserAllocated.currHospitalId,
        currHospitalName: this.editableUserAllocated.currHospitalName,
        currHospitalCode: this.editableUserAllocated.currHospitalCode,
        districtId: this.editableUserAllocated.districtId,
        districtName: this.editableUserAllocated.districtName,
        typeId: this.editableUserAllocated.typeId,
        typeName: this.editableUserAllocated.typeName,
        userId: this.editableUserAllocated.userId,
        userName: this.editableUserAllocated.userName,
        visitDate: this.editableUserAllocated.visitDate,
        description: this.editableUserAllocated.description,
        prevHospitalId: this.editableUserAllocated.prevHospitalId,
        prevHospitalName: this.editableUserAllocated.prevHospitalName,
        prevHospitalCode: this.editableUserAllocated.prevHospitalCode,
        createdDate: now,
        createdBy: '',
        updatedDate: now,
        updatedBy: admin,
      };

      updatePayload = payload;

      // console.log('Payload for Updated', payload);

      this.http.put(`${this.baseUrl}/up-user-allocations/${this.editableUserAllocated.rowId}`, updatePayload)
        .subscribe({
          next: (response: any) => {
            if (response[0].status == 'Success') {
              this.toastr.success(response[0].errorMsg);
              this.loadUserAllocatedList();

              const modalEl = document.getElementById('UserTimeAllocatedModel');
              if (modalEl) {
                const modalInstance = bootstrap.Modal.getInstance(modalEl);
                if (modalInstance) {
                  modalInstance.hide();
                }
              }
            } else if (response[0].status == 'Failed')
              this.toastr.warning(response[0].errorMsg);
          },
          error: (error) => {
            this.toastr.error('Failed to Update slots.');
            console.error('Error:', error);
          }
        });
    }
  }

  deleteAllocatedUser(id: number): void {
    const confirmed = window.confirm(`Are you sure you want to delete?`);

    if (confirmed) {
      this.http.delete(`${this.baseUrl}/DeleteUserAllocatedTimeSlot?id=${id}`).subscribe((res: any) => {
        if (res.status == 'Success') {
          this.toastr.success(res.errorMsg);
          this.loadUserAllocatedList();
        }
        else {
          this.toastr.error("Failed, try again!")
          console.error(res.errorMsg);
        }
      }, error => {
        if (error.status >= 400) {
          this.toastr.warning("Error!");
          console.error(error.error);
        }
      });
    }
  }

  // FilterRecordDateWise() {
  //   const payload = {
  //     userName: this.userSelected.userName || '',
  //     hospitalName: this.hospitalsSelected[0]?.hospitalName || '',
  //     districtName: this.districtSelected[0]?.districtName || '',
  //     hospitalType: this.hospitalTypeSelected[0]?.typeName || '',
  //     fromDate: this.fromDateFilter,
  //     toDate: this.toDateFilter
  //   };

  //   console.log('Filter click:', payload);

  //   this.http.post(`${this.baseUrl}/filter-allocated-slots`, payload)
  //     .subscribe(
  //       (res: any) => {
  //         this.userAllocatedList = res;
  //         this.filteredList = [...res];
  //       },
  //       (error) => {
  //         console.error('Error fetching filtered records:', error);
  //       }
  //     );
  // }

  FilterRecordDateWise() {
    const selectedUserNames = this.userSelected?.userName ? [this.userSelected.userName] : [];
    const selectedHospitalNames = this.hospitalsSelected.map(h => h.hospitalName);
    const selectedDistrictNames = this.districtSelected.map(d => d.districtName);
    const selectedHospitalTypes = this.hospitalTypeSelected.map(t => t.typeName);

    if (!this.userAllocatedList || this.userAllocatedList.length === 0) {
      this.toastr.warning('No data in userAllocatedList to filter.');
      return;
    }

    const fromDateStr = this.fromDateFilter?.split('T')[0];
    const toDateStr = this.toDateFilter?.split('T')[0];

    const matches = (value: string, selected: string[]) =>
      !selected.length || selected.includes(value);

    this.filteredList = this.userAllocatedList.filter(item => {
      const visitDateStr = item.visitDate?.split('T')[0];

      return (
        matches(item.userName, selectedUserNames) &&
        matches(item.currHospitalName, selectedHospitalNames) &&
        matches(item.districtName, selectedDistrictNames) &&
        matches(item.typeName, selectedHospitalTypes) &&
        (!fromDateStr || visitDateStr >= fromDateStr) &&
        (!toDateStr || visitDateStr <= toDateStr)
      );

    });

    this.toastr.success('List is filtered!');
  }

  exportToExcel(): void {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.filteredList);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Scheduled_Alloted_Time');

    const excelBuffer: any = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const blob: Blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    const dateTime = new Date().toISOString().split('T');
    const formattedDateTime = `${dateTime[0]} ${dateTime[1].split('.')[0]}`;

    FileSaver.saveAs(blob, `Scheduled_Alloted_Time_${formattedDateTime}.xlsx`);
  }
}
