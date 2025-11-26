import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
declare var bootstrap: any;

@Component({
  selector: 'app-grievance',
  templateUrl: './grievance.component.html',
  styleUrls: ['./grievance.component.css']
})

export class GrievanceComponent implements OnInit {
  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
  ) { }

  private apiUrl = environment.apiUrl;
  sessionUserId: any = JSON.parse(sessionStorage.getItem('AppSession') || '').userId;

  selectedStatus: string = 'Open';
  statusCounts: any = {
    Open: 0,
    Approval: 0,
    Default: 0
  };

  ngOnInit(): void {
    this.getStaffDetails();
    // this.loadCategoryReport();
    this.getGrievancesList();

  }

  editBarcodes: any[] = [];

  devices: any[] = [];
  devicesModal: any[] = [];
  reportCategories: any[] = [];
  grievanceList: any[] = [];
  filteredGrievanceList: any[] = [];
  limit = 10;


  // grievanceIdSelected: number = 0;  // stores the id selected
  // grievanceTicketSelected: string = ''; // stores the ticket id selected
  grievanceTicketIdGenerated: string = ''; // Stores the generated ticket id at every submit
  
  deviceTypeSelect: any = '';
  deviceSelect: any[] = [];
  
  reportCategorySelect: any[] = [];
  grievanceTitle: any = null;
  problemDetails: string = '';
  grievanceDate = new Date().toISOString().split('T')[0];

  // grievanceIdSelectedModal: number = 0;  // stores the id selected
  // grievanceTicketSelectedModal: string = ''; // stores the ticket id selected
  // grievanceTicketIdGeneratedModal: string = ''; // Stores the generated ticket id at every submit
  
  staffDetailsObj: any = {
    staffDistrictId: null,
    staffDistrictName: '',
    staffHospitalTypeId: null,
    staffHospitalTypeName: '',
    staffHospitalId: null,
    staffHospitalName: '',
    staffDepartmentId: null,
    staffDepartmentName: ''
  };


  // Approval Section Follows
  selectedRow: any;
  showApprovalModal: boolean = false
  approvalRemarks: string = '';

  // ? check
  grievanceModalObj: any  = {
    // id: 0,
    // grievanceId: '',
    // districtId: 0,
    // hospitalTypeId: 0,
    // hospitalId: 0,
    // devicetype: '',
    // deviceTypeId: '',
    // deviceTypeName: '',
    // barcode: '',
    // grievanceTitle: '',
    // problemDetails: '',
    // grievanceDate: '',
    // // zoneName: '',
    // // zoneHeadId: 0,
    // createdBy: '',
  }

  generateGrievanceId(): string {
    const prefix = 'GRV';
    const randomNumber1 = Math.floor(100 + Math.random() * 900);
    const randomLetter = String.fromCharCode(65 + Math.floor(Math.random() * 26));  // A–Z
    const randomNumber2 = Math.floor(1000 + Math.random() * 9000); // 4-digit number (1000–9999)

    this.grievanceTicketIdGenerated = `${prefix}${randomNumber1}${randomLetter}${randomNumber2}`
    return this.grievanceTicketIdGenerated;

  }

  clearSelectedValues(): void {

    // this.grievanceIdSelected = 0;
    // this.grievanceTicketSelected = '';
    // this.grievanceTicketIdGenerated = '';

    this.deviceSelect = [];
    this.grievanceTitle = '';
    this.problemDetails = '';
    // this.grievanceModalObj = null;
    
    // this.grievanceIdSelectedModal = 0;
    // this.grievanceTicketSelectedModal = '';
    // this.grievanceTicketIdGeneratedModal = '';
  }

  // Working
  getStaffDetails(): void {
    this.http.get(`${this.apiUrl}/app/user/staff-details?staffId=${this.sessionUserId}`)
      .subscribe({
        next: (res: any) => {
          if (res.status === 'Success' && res.data) {
            if (res.data.length > 0) {
              const data = res.data[0];
            this.staffDetailsObj = {
              staffDistrictId: data.districtId,
              staffDistrictName: data.districtName,
              staffHospitalTypeId: data.hospitalTypeId,
              staffHospitalTypeName: data.hospitalTypeName,
              staffHospitalId: data.hospitalId,
              staffHospitalName: data.hospitalName,
              staffDepartmentId: data.departmentId,
              staffDepartmentName: data.departmentName
            }

            this.loadDevicesList();
            }
          }
        },
        error: (err) => {
          if (err.status === 404) {
            console.warn('Staff details not found (404).');
          } else {
            console.error('Unexpected HTTP error occurred:', err);
          }
        }
      });
  }

  // Working
  loadDevicesList(): void {
    if (this.staffDetailsObj.staffHospitalId !== null && this.staffDetailsObj.staffDepartmentId !== null) {
      this.getAssetDeviceList(this.staffDetailsObj.staffHospitalId, this.staffDetailsObj.staffDepartmentId);
    }
    else {
      this.devices = [];
    }
  }

  // Working
  getAssetDeviceList(hospitalId: number, departmentId: number): void {
    this.http.get(`${this.apiUrl}/app/Grievance/device-list`)
      .subscribe({
        next: (res: any) => {
          if (res.status === "Success") {
            // this.devices = res.data;
            this.devices = res.data.filter((d: { hospitalId: number, departmentId: number }) =>
              d.hospitalId === hospitalId && d.departmentId === departmentId);
          }
        },
        error: (error: any) => {
          console.error(error);
        }
      })
  }

  // updateSelectCategory(): void {
  //   const selected = this.reportCategorySelect;
  //   const NON_LIS_ID = 7;

  //   if (!selected)
  //     return;

  //   const hasNonLis = selected.some((item: any) => item.id === NON_LIS_ID);

  //   if (hasNonLis && selected.length > 1) {
  //     // If Non Lis is selected along with others, keep only Non Lis
  //     this.reportCategorySelect = selected.filter((item: any) => item.id === NON_LIS_ID);
  //   }
  //   if (!hasNonLis && selected.length > 0) {
  //     // If others are selected and user selects Non Lis afterward
  //     const nonLisItem = selected.find((item: any) => item.id === NON_LIS_ID);
  //     if (nonLisItem) {
  //       this.reportCategorySelect = selected.filter((item: any) => item.id !== NON_LIS_ID);
  //     }
  //   }
  // }

  getGrievancesList(): void {
     // Fetch List !Working
    this.http.get(`${this.apiUrl}/app/Grievance/list/0`)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {

            this.grievanceList = res.data;
            this.updateStatusCounts();
            this.applyGrievanceFilter();
          }
        },
        error: (err) => console.error(err)
      });
  }

  // Handle submit button !Working
  onHandleSubmit(): void {
    // Validation Below if any
    // -->

    if (!this.staffDetailsObj ||
      !this.staffDetailsObj.staffHospitalName ||
      !this.staffDetailsObj.staffDepartmentName) {
      this.toastr.warning('Invalid Hospital Name and Department');
      return;
    }

    if(this.deviceSelect.length === 0) {
      this.toastr.warning('Please select Device');
      return;
    }


    const payload = {
      id: 0,
      grievanceId: this.generateGrievanceId(),
      districtId: this.staffDetailsObj.staffDistrictId,
      hospitalTypeId: this.staffDetailsObj.staffHospitalTypeId,
      hospitalId: this.staffDetailsObj.staffHospitalId,
      departmentId: this.staffDetailsObj.staffDepartmentId,
      deviceTypeId: this.deviceSelect.map((d: { deviceId: any; }) => d.deviceId).join(', '),
      deviceTypeName: this.deviceSelect.map((d: { deviceName: any; }) => d.deviceName).join(', '),
      barcode: this.deviceSelect.map((d: { barcode: any; }) => d.barcode).join(', '),
      makeId: this.deviceSelect.map((d: { makeId: any; }) => d.makeId).join(', '),
      makeName: this.deviceSelect.map((d: { makeName: any; }) => d.makeName).join(', '),
      grievanceTitle: this.grievanceTitle,
      problemDetails: this.problemDetails,
      grievanceDate: this.grievanceDate,
      createdBy: this.sessionUserId,
    };

    this.http.post(`${this.apiUrl}/app/Grievance/add`, payload)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.toastr.success(res.message);
            this.clearSelectedValues();
            this.getGrievancesList();
          }
          else {
            this.toastr.warning(res.message);
          }
        },
        error: (error: any) => {
          this.toastr.error('something went wrong!');
          console.error(error.message)
        }
      });
  }

  // Working
  handleOnRowEditClick(id: number) {
    if (id === null)
      return;
    
    this.http.get(`${this.apiUrl}/app/Grievance/list/${id}`)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            const data = res.data[0];
            const barcodes = data.barcode ? data.barcode.split(', ').map((b: string) => b.trim()) : [];  // ["6996811", "F32DE31"]
            
            this.grievanceModalObj = {
              grievanceId: data.id,
              grievanceTicketId: data.grievanceId,
              districtId: data.districtId,
              hospitalTypeId: data.hospitalTypeId,
              hospitalId: data.hospitalId,
              hospitalName: data.hospitalName,
              departmentId: data.departmentId,
              departmentName: data.departmentName,
              deviceSelect: this.devices.filter(d => barcodes.includes(d.barcode)),
              grievanceTitle: data.grievanceTitle,
              problemDetails: data.problemDetails,
              grievanceDate: data.grievanceDate.split('T')[0],
            }

            // console.log('Modal values: ', this.grievanceModalObj);

          }
        },
        error: (error: any) => {
          console.error(error);
        }
      })
  }

  // Handle update button - Working ✓
  handleOnUpdate(): void {
    const payload = {
      id: this.grievanceModalObj.grievanceId,
      grievanceId: this.grievanceModalObj.grievanceTicketId,
      districtId: this.grievanceModalObj.districtId,
      hospitalTypeId: this.grievanceModalObj.hospitalTypeId,
      hospitalId: this.grievanceModalObj.hospitalId,
      departmentId: this.grievanceModalObj.departmentId,
      deviceTypeId: this.grievanceModalObj.deviceSelect.map((d: { deviceId: any; }) => d.deviceId).join(', '),
      deviceTypeName: this.grievanceModalObj.deviceSelect.map((d: { deviceName: any; }) => d.deviceName).join(', '),
      barcode: this.grievanceModalObj.deviceSelect.map((d: { barcode: any; }) => d.barcode).join(', '),
      makeId: this.grievanceModalObj.deviceSelect.map((d: { makeId: any; }) => d.makeId).join(', '),
      makeName: this.grievanceModalObj.deviceSelect.map((d: { makeName: any; }) => d.makeName).join(', '),
      grievanceTitle: this.grievanceModalObj.grievanceTitle,
      problemDetails: this.grievanceModalObj.problemDetails,
      grievanceDate: this.grievanceModalObj.grievanceDate,
      createdBy: this.sessionUserId,
    };

    // console.log('Handle on Update', JSON.stringify(payload));

    this.http.post(`${this.apiUrl}/app/Grievance/edit/${this.grievanceModalObj.grievanceId}/${this.grievanceModalObj.grievanceTicketId}`, payload)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.toastr.success(res.message);
            this.clearSelectedValues();
            this.getGrievancesList();

            const modalEl = document.getElementById('grievanceModal');
            if (modalEl) {
              const modalInstance = bootstrap.Modal.getInstance(modalEl);
              if (modalInstance) {
                modalInstance.hide();
              }
            }

          }
          else {
            this.toastr.warning(res.message);
          }
        },
        error: (error: any) => {
          this.toastr.error('something went wrong!');
          console.error(error.message)
        }
      });

  }

  closeModal(): void {
    this.showApprovalModal = false;
    this.approvalRemarks = '';
  }

  openApprovalModal(row: any): void {
    if (row.approveStatus === 'Pending') {
      // Trigger your modal logic here
      this.selectedRow = row;
      this.showApprovalModal = true;
    }
  }

  submitApproval(status: 'Approved' | 'Rejected'): void {
    if (this.approvalRemarks === '') {
      this.toastr.warning('Remarks is mandatory');
      return;
    }

    const payload = {
      grievanceId: this.selectedRow.id,
      grievanceTicketId: this.selectedRow.grievanceId,
      approveStatus: status,
      approveRemarks: this.approvalRemarks,
      approvedBy: this.sessionUserId,
    }

    console.log('Hanle on Approval', payload);

    this.http.post(`${this.apiUrl}/app/grievance/approval`, payload)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.toastr.success(res.message);
            this.getGrievancesList();
            // Close modal
            this.showApprovalModal = false;
            this.approvalRemarks = '';
          }
        },
        error: (err) => console.error(err)
      })

  }

  // Previous Date validation
  checkPreviousDate(grievanceDate: string): void {
    const selectedDate = new Date(grievanceDate);
    const today = new Date();

    // Strip time part for accurate date-only comparison
    selectedDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      alert('Grievance date cannot be earlier than today.');
      this.grievanceDate = new Date().toISOString().split('T')[0];
      this.grievanceModalObj.grievanceDate = new Date().toISOString().split('T')[0];
    }
  }

  // UI Controls Functionality --> Switch button work below
  onStatusSwitch(status: string): void {
    this.selectedStatus = status;
    this.applyGrievanceFilter();
  }

  updateStatusCounts(): void {
    this.statusCounts = {
      Open: 0,
      Approval: 0,
      Default: 0
    };

    for (const grievance of this.grievanceList) {
      const status = grievance.grievanceStatus;

      if (status == 'Open' || status == 'InProcess'
        || status == 'Assigned' || status == 'Approval'
        || status == 'ReAssign') {
        this.statusCounts.Open++;
      }
      if (status == 'Approval') {
        this.statusCounts.Approval++;
      }

      this.statusCounts.Default++; // Total count
    }
  }

  applyGrievanceFilter(): void {
    switch (this.selectedStatus) {
      case 'Open':
        this.filteredGrievanceList = this.grievanceList.filter(item =>
          ['Open', 'InProcess', 'Assigned', 'Approval', 'ReAssign'].includes(item.grievanceStatus)
        );
        break;

      case 'Approval':
        this.filteredGrievanceList = this.grievanceList.filter(item =>
          item.grievanceStatus === 'Approval'
          // && item.approveStatus === 'Pending'
        );
        break;

      default:
        this.filteredGrievanceList = [...this.grievanceList];
    }
  }

}
