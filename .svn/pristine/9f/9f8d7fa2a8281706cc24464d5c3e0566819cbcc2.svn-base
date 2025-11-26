import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';
import { Router } from '@angular/router';

@Component({
  selector: 'app-non-analyzer-overview',
  templateUrl: './non-analyzer-overview.component.html',
  styleUrls: ['./non-analyzer-overview.component.css']
})
export class NonAnalyzerOverviewComponent {

  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
    private router: Router,
  ) { }

  private baseUrl = environment.apiUrl;
  sessionDtl = JSON.parse(sessionStorage.getItem('AppSession') || '[]')?.[0] ?? {};

  districts: any = [];
  hospitalMastOriginal: any[] = [];
  hospitalMast: any[] = []
  hospitalTypes: any = []

  districtSelected: any[] = [];
  hospitalTypeSelected: any[] = [];
  hospitalsSelected: any[] = [];

  hospitalSelect: any;
  hospitalCodeSelect: any;

  nonAnalyzerOverViewList: any[] = [];
  filteredList: any = [];
  limitSummary = 10;

  nonAnalyzerDetailsList: any[] = [];
  filteredDetailList: any[] = [];

  limitDetail = 5;

  showDetailModal = false;
  showAnalyzerReportingModal = false;

  // Report Modal Fields
  reportingFields: any = {
    hospitalId: '',
    barcode: '',
    deviceId: '',
    deviceName: '',
    categoryId: '',
    lis: '',
    remarks: '',
    userName: this.sessionDtl.userName,
  }

  reportCategory: any = [];

  lisOptions = [
    { id: 1, name: 'LIS' },
    { id: 2, name: 'Non-LIS' }
  ];

  ngOnInit(): void {
    this.getNonAnalyzerHospitalList();
    this.loadDistricts();
    this.loadHospitalType();
    this.loadHospitalMasterList();
    this.loadCategoryReport();
  }

  loadCategoryReport(): any {

    this.http.get(`${this.baseUrl}/dashboard/analyzer/report-category-list`)
      .subscribe({
        next: (res: any) => {
          if (res.length > 0) {
            this.reportCategory = res;
          }
        },
        error: (error: any) => {
          console.error('api error: ', error)
        }
      }
      )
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
    console.log('filtered hospital: ', filtered)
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

  getNonAnalyzerHospitalList(): void {

    this.http.get(`${this.baseUrl}/dashboard/analyzer/summary-list/non-analyzer`)
      .subscribe({
        next: (data: any) => {
          if (data.length > 0) {
            this.nonAnalyzerOverViewList = data;
            this.filteredList = [...data];
            // console.log('Non-Analyzer list', this.nonAnalyzerOverViewList);
          }
        }, error: (error) => {
          if (error.status >= 400) {
            console.error('Error:', error.error);
          }
        }
      })
  }

  updateFilter(event: Event) {
    const val = (event.target as HTMLInputElement).value.toLowerCase();
    // simple global filter: checks all values
    this.filteredList = this.nonAnalyzerOverViewList.filter(row =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(val)
    );
  }

  updateDetailsFilter(event: Event) {
    const val = (event.target as HTMLInputElement).value.toLowerCase();
    // simple global filter: checks all values
    this.filteredDetailList = this.nonAnalyzerDetailsList.filter(row =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(val)
    );
  }

  showNonAnalyzerDetails(Id: number, type: string) {
    this.hospitalSelect = this.hospitalMastOriginal.find(h => h.hospitalId === Id)?.hospitalName;
    this.hospitalCodeSelect = this.hospitalMastOriginal.find(h => h.hospitalId === Id)?.hospitalCode;

    this.http.get(`${this.baseUrl}/dashboard/analyzer/detail/${Id}/${type}`)
      .subscribe({
        next: (data: any) => {
          if (data.length > 0) {
            this.nonAnalyzerDetailsList = data;
            this.filteredDetailList = [...data]
            // console.log('Analyzer List: ', this.nonAnalyzerDetailsList);
            this.showDetailModal = true;
          }
        },
        error: (error: any) => {
          this.toastr.warning(error.error.message);
          console.error('Error:', error);
        }
      });
  }


  closeModal() {
    this.showDetailModal = false;

    this.hospitalSelect = '';
    this.hospitalCodeSelect = '';
  }

  reportNonAnalyzer(barcode: string, deviceId: string, deviceName: string, hospitalId: number) {

    // console.log('barcode: ', barcode);
    // console.log('deviceId: ', deviceId);
    // console.log('deviceName: ', deviceName);
    // console.log('hospitalId: ', hospitalId);
    // this.showDetailModal = false;

    this.reportingFields = {
      ...this.reportingFields,
      barcode,
      deviceId,
      deviceName,
      hospitalId
    };

    this.showAnalyzerReportingModal = true;
  }

  closeReportModal() {

    this.showAnalyzerReportingModal = false;
    // this.showDetailModal = true;
  }

  hanldeOnSubmitReport(): void {
    console.log('reporting fields', this.reportingFields);

    if (this.reportingFields.categoryId == '' || this.reportingFields.lis == '') {
      this.toastr.warning('Invalid Category!');
      return;
    }

    const payload = this.reportingFields;

    this.http.post(`${this.baseUrl}/dashboard/analyzer/feedback`, payload)
      .subscribe({
        next: (response: any) => {
          if (response.status == 'Success') {
            this.closeReportModal();
            this.toastr.success(response.message);
          }
        },
        error: (error) => {
          this.toastr.warning('Some thing went wrong.');
          console.error('api Error:', error);
        }
      })
  }

  FilterRecord() {
    const selectedHospitalNames = this.hospitalsSelected.map(h => h.hospitalName);
    const selectedDistrictNames = this.districtSelected.map(d => d.districtName);
    const selectedHospitalTypes = this.hospitalTypeSelected.map(t => t.typeName);

    if (!this.nonAnalyzerOverViewList || this.nonAnalyzerOverViewList.length === 0) {
      this.toastr.warning('No data in userAllocatedList to filter.');
      return;
    }

    const matches = (value: string, selected: string[]) =>
      !selected.length || selected.includes(value);

    this.filteredList = this.nonAnalyzerOverViewList.filter(item => {
      return (
        matches(item.hospitalName, selectedHospitalNames) &&
        matches(item.districtName, selectedDistrictNames) &&
        matches(item.hospitalTypeCode, selectedHospitalTypes)
      );

    });

    this.toastr.success('List is filtered!');
  }

  exportToExcel(): void {
    const confirmed = window.confirm('Are you sure want to export?');

    if (!confirmed)
      return;

    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.filteredList);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'NonAnalyzer_Summary');

    const excelBuffer: any = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const blob: Blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    const dateTime = new Date().toISOString().split('T');
    const formattedDateTime = `${dateTime[0]} ${dateTime[1].split('.')[0]}`;

    FileSaver.saveAs(blob, `NonAnalyzer_Summary-${formattedDateTime}.xlsx`);
  }

  detailExportToExcel(): void {
    const confirmed = window.confirm('Are you sure want to export?');

    if (!confirmed)
      return;

    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.filteredDetailList);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'NonAnalyzer_Summary_Detail');

    const excelBuffer: any = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const blob: Blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    const dateTime = new Date().toISOString().split('T');
    const formattedDateTime = `${dateTime[0]} ${dateTime[1].split('.')[0]}`;

    FileSaver.saveAs(blob, `NonAnalyzer_Summary_Detail_${formattedDateTime}.xlsx`);
  }

  ////

  redirectReported(): void {

    this.router.navigate(['/home/dashboard/non-analyzer/reports']);
  }
}
