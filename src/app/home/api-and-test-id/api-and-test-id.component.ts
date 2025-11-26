import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

declare var bootstrap: any;

@Component({
  selector: 'app-api-and-test-id',
  templateUrl: './api-and-test-id.component.html',
  styleUrls: ['./api-and-test-id.component.css']
})
export class ApiAndTestIdComponent {

  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
  ) { }

  private baseUrl: string = environment.apiUrl;

  districts: any = [];
  hospitalMastOriginal: any[] = [];

  apiTestList: any[] = [];
  filteredList: any[] = [];
  limit = 10;

  hospitalMast: {
    hospitalId: number, districtId: number,
    typeId: number, hospitalName: string, hospitalCode: string
  }[] = []

  hospitalTypes: any = [];

  selectedInput: any = {
  }

  editableSelectedInput: any = {}

  fromDateFilter: string = new Date().toISOString().split('T')[0];
  toDateFilter: string = new Date().toISOString().split('T')[0];

  ngOnInit(): void {
    this.resetFields();
  }

  resetFields(): void {
    this.selectedInput = {
      id: '0',
      districtSelected: '',
      hospitalTypeSelected: '',
      hospitalsSelected: {
        hospitalId: '',
        hospitalName: '',
        hospitalCode: '',
        districtId: '',
        districtName: '',
        typeId: '',
        typeName: ''
      },
      hospitalsCodeDisplay: '',
      apiPath: '',
      fileName: '',
      fileType: '',
      fileBase64: '',
      selectedFile: '',
      createdBy: 'ADMIN'
    };
    this.resetFileSelection();
    this.resetFileSelectionModal();
    this.loadDistricts();
    this.loadHospitalType();
    this.loadHospitalMasterList();
    this.loadApiTestIdList();
  }

  resetFileSelection(): void {
    const fileInput = document.querySelector<HTMLInputElement>(".custom-file-input");
    if (fileInput) {
      fileInput.value = ""; // Clear selected file
    }
  }

  resetFileSelectionModal(): void {
    const fileInput = document.querySelector<HTMLInputElement>(".custom-file-input-modal");
    if (fileInput) {
      fileInput.value = ""; // Clear selected file
    }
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

  loadApiTestIdList(): void {

    this.http.get(`${this.baseUrl}/GetApiTestIds?id=0`)
      .subscribe({
        next: (response: any) => {
          if (response.length > 0)
            this.apiTestList = response;
          this.filteredList = [...response];
        }, error: (error) => {
          console.error('Error:', error);
        }
      })
  }

  getApiTestIdRow(id: number): void {

    this.http.get(`${this.baseUrl}/GetApiTestIds?id=${id}`)
      .subscribe({
        next: (response: any) => {
          if (response.length > 0) {
            const data = response[0];

            // Find the matching hospital object from `hospitalMast`
            const selectedHospital = this.hospitalMast.find(h => h.hospitalId === data.hospitalId);

            // Update the `editableSelectedInput` with proper hospital selection
            this.editableSelectedInput = {
              ...data,
              rowId: id,
              hospitalSelected: selectedHospital || {
                hospitalId: data.hospitalId,
                hospitalName: data.hospitalName,
                hospitalCode: data.hospitalCode,
                districtId: data.districtId,
                typeId: data.typeId
              }
            };

            // console.log(this.editableSelectedInput);

            this.resetFileSelectionModal();
          }
        }, error: (error) => {
          console.error('Error:', error);
        }
      })
  }

  updateFilter(event: Event) {
    const val = (event.target as HTMLInputElement).value.toLowerCase();
    // simple global filter: checks all values
    this.filteredList = this.apiTestList.filter(row =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(val)
    );
  }

  FilterHospitals(): void {
    // debugger;
    let filtered = [...this.hospitalMastOriginal];

    if (this.selectedInput.districtSelected) {
      const selectedDistrictId = this.selectedInput.districtSelected.districtId;
      filtered = filtered.filter(h =>
        h.districtId === selectedDistrictId
      );
    }

    if (this.selectedInput.hospitalTypeSelected) {
      const selectedTypeId = this.selectedInput.hospitalTypeSelected.typeId;
      filtered = filtered.filter(h =>
        h.typeId === selectedTypeId
      );
    }
    this.hospitalMast = filtered;
  }

  SetHospitalCodes() {
    // console.log('Hospitals Selected: ', this.selectedInput.hospitalsSelected);
    // debugger;
    this.selectedInput.hospitalsCodeSelected = this.selectedInput.hospitalsSelected.hospitalCode

    // this.hospitalsCodeDisplay = this.hospitalsCodeSelected
    //   .map(h => `${h.name}: ${h.code}`)
    //   .join(', ');
  }

  setEditHospitalCodes(): void {
    //debugger;
    // console.log('Edit Hospitals Selected: ', this.editableSelectedInput.hospitalSelected);

    if (this.editableSelectedInput.hospitalSelected) {
      const { hospitalId, hospitalName, hospitalCode, districtId, typeId } = this.editableSelectedInput.hospitalSelected;

      this.editableSelectedInput.hospitalId = hospitalId;
      this.editableSelectedInput.hospitalName = hospitalName;
      this.editableSelectedInput.hospitalCode = hospitalCode;
      this.editableSelectedInput.districtId = districtId;
      this.editableSelectedInput.typeId = typeId;
    }
  }

  // Form File upload
  onFileChange(event: any): void {
    // debugger;
    const file = event.target.files[0];

    if (!file) return;

    const allowedTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
      'application/vnd.ms-excel' // .xls
    ];

    if (!allowedTypes.includes(file.type)) {
      this.toastr.warning('Only Excel files are allowed (.xls or .xlsx)');
      this.selectedInput.fileName = '';
      this.selectedInput.fileType = '';
      this.selectedInput.fileBase64 = '';
      this.selectedInput.selectedFile = '';
      this.resetFileSelection();
      return;
    }

    this.selectedInput.fileName = file.name;
    this.selectedInput.fileType = file.type;
    this.selectedInput.selectedFile = file;

    // const reader = new FileReader();
    // reader.onload = () => {
    //   const base64String = reader.result as string;
    //   this.selectedInput.fileBase64 = base64String;
    // };
    // reader.readAsDataURL(file); // Convert to base64
  }

  onModalFileChange(event: any): void {
    const file = event.target.files[0];

    if (!file) return;

    const allowedTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
      'application/vnd.ms-excel' // .xls
    ];

    if (!allowedTypes.includes(file.type)) {
      this.toastr.warning('Only Excel files are allowed (.xls or .xlsx)');
      this.editableSelectedInput.fileName = '';
      this.editableSelectedInput.fileType = '';
      this.editableSelectedInput.fileBase64 = '';
      this.editableSelectedInput.selectedFile = '';
      this.resetFileSelection();
      return;
    }

    this.editableSelectedInput.fileName = file.name;
    this.editableSelectedInput.fileType = file.type;
    this.editableSelectedInput.selectedFile = file;
  }

  handleOnSubmit(): void {
    const { hospitalsSelected, apiPath, selectedFile, createdBy } = this.selectedInput;

    if (!hospitalsSelected?.hospitalId || !hospitalsSelected?.hospitalName || !hospitalsSelected?.hospitalCode) {
      this.toastr.error("Please select a valid hospital.");
      return;
    }
    if (!selectedFile) {
      this.toastr.warning('Please select a valid Excel file.');
      return;
    }
    
    const districtName = this.districts.find((d: { districtId: any; }) => d.districtId === hospitalsSelected.districtId)?.districtName || '';
    const typeName = this.hospitalTypes.find((t: { typeId: any; }) => t.typeId === hospitalsSelected.typeId)?.typeName || '';

    const formData = new FormData();
    formData.append('id', '0');
    formData.append('hospitalId', hospitalsSelected.hospitalId);
    formData.append('hospitalName', hospitalsSelected.hospitalName);
    formData.append('hospitalCode', hospitalsSelected.hospitalCode);
    formData.append('districtId', hospitalsSelected.districtId);
    formData.append('districtName', districtName);
    formData.append('typeId', hospitalsSelected.typeId);
    formData.append('typeName', typeName);
    formData.append('apiPath', apiPath);
    formData.append('createdBy', createdBy);
    formData.append('file', selectedFile);

    this.http.post(`${this.baseUrl}/add-api-Test-Id`, formData).subscribe({
      next: (response: any) => {
        if (response[0].status == 'Success') {
          this.toastr.success(response[0].errorMsg);
          this.resetFields();
        } else if (response[0].status == 'Failed') {
          this.toastr.warning(response[0].errorMsg);
        }
      },
      error: (error) => {
        this.toastr.error('Failed to add.');
        console.error('Error:', error);
      }
    });

  }

  handleOnUpdate(): void {
    const { id, rowId, hospitalSelected, apiPath, selectedFile, createdBy } = this.editableSelectedInput;

    // if (!selectedFile) {
    //   // alert('Please select a valid Excel file.'); // Modal File
    //   this.toastr.warning('Please select a valid Excel file.');
    //   return;
    // }

    const districtName = this.districts.find((d: { districtId: any; }) => d.districtId === hospitalSelected.districtId)?.districtName || '';
    const typeName = this.hospitalTypes.find((t: { typeId: any; }) => t.typeId === hospitalSelected.typeId)?.typeName || '';

    const formData = new FormData();
    formData.append('id', id);
    formData.append('rowId', rowId);
    formData.append('hospitalId', hospitalSelected.hospitalId);
    formData.append('hospitalName', hospitalSelected.hospitalName);
    formData.append('hospitalCode', hospitalSelected.hospitalCode);
    formData.append('districtId', hospitalSelected.districtId);
    formData.append('districtName', districtName);
    formData.append('typeId', hospitalSelected.typeId);
    formData.append('typeName', typeName);
    formData.append('apiPath', apiPath);
    formData.append('createdBy', createdBy);
    formData.append('file', selectedFile);

    this.http.post(`${this.baseUrl}/update-api-Test-Id`, formData).subscribe({
      next: (response: any) => {
        if (response[0].status == 'Success') {
          this.toastr.success(response[0].errorMsg);
          this.resetFields();

          const modalEl = document.getElementById('apiAndTestModel');
          if (modalEl) {
            const modalInstance = bootstrap.Modal.getInstance(modalEl);
            if (modalInstance) {
              modalInstance.hide();
            }
          }
        } else if (response[0].status == 'Failed') {
          this.toastr.warning(response[0].errorMsg);
        }
      },
      error: (error) => {
        this.toastr.error('Failed to add.');
        console.error('Error:', error);
      }
    });

  }

  handleOnDelete(id: number): void {
    const confirmed = window.confirm(`Are you sure you want to delete?`);

    if (confirmed) {
      this.http.delete(`${this.baseUrl}/deleteApiTestId?id=${id}`).subscribe((res: any) => {
        if (res.status == 'Success') {
          this.toastr.success(res.errorMsg);
          this.resetFields();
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

  // Filter Records ...
  FilterRecordDateWise() {
    // debugger;
    const payload = { fromDate: this.fromDateFilter, toDate: this.toDateFilter };

    this.http.post(`${this.baseUrl}/filter-api-testid`, payload)
      .subscribe(
        (res: any) => {
          this.apiTestList = res;
          this.filteredList = [...res];
          this.toastr.success('List is Filtered.')
        },
        (error) => {
          console.error('Error fetching filtered records:', error);
        }
      );
  }

  getDownloadUrl(id: number): string {
    return `${this.baseUrl}/download-api-test-id/${id}`;
}
}
