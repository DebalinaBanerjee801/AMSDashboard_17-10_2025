import { HttpClient, HttpParams } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-device-problem-areas',
  templateUrl: './device-problem-areas.component.html',
  styleUrls: ['./device-problem-areas.component.css']
})
export class DeviceProblemAreasComponent implements OnInit {

  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
  ) { }

  baseUrl: string = environment.apiUrl;
  sessionDtl = sessionStorage.getItem('AppSession');


  ngOnInit(): void {
    this.loadDistricts();
    this.loadHospitalTypes();
    this.loadHospitals();
    this.loadCategoryReport();
    this.loadDevicesAnalyzerNonAnalyzers();
  }

  districts: any[] = []; districtSelected: any[] = []
  hospitalTypes: any[] = []; hospitalTypeSelected: any[] = [];
  hospitals: any[] = []; hospitalSelected: any[] = [];
  hospitalsOrg: any[] = []; deviceSelected: any = '';

  reportCategory: any[] = []; categorySelected: any = '';

  // selectedCategoryIdString: string = '';
  // selectedCategoryNameString: string = '';

  devicesList_All: any[] = [];
  deviceList_Not_Non_Lis: any[] = [];
  filteredDevicesList: any[] = [];
  devicelimit = 5;

  loadDistricts(): any {
    this.http.get(`${this.baseUrl}/District/Getdistrict?id=0`)
      .subscribe({
        next: (data: any) => {
          if (data.length > 0)
            this.districts = data;
        }, error: (error) => {
          if (error.status >= 400) {
            // this.toastr.error('Error loading Districts');
            console.error(error);
          }
        }
      })
  }

  loadHospitalTypes(): any {
    this.http.get(`${this.baseUrl}/Hospital/Type?id=0`)
      .subscribe({
        next: (data: any) => {
          if (data.length > 0)
            this.hospitalTypes = data;
        }, error: error => {
          if (error.status >= 400) {
            // this.toastr.error('Error loading Type');
            console.error(error);
          }
        }
      });
  }

  loadHospitals(): any {
    this.http.get(`${this.baseUrl}/Hospital?id=0`)
      .subscribe({
        next: (data: any) => {
          if (data.length > 0) {
            this.hospitalsOrg = data;
            this.hospitals = [...this.hospitalsOrg];
          }
        }, error: error => {
          if (error.status >= 400) {
            // this.toastr.error('Error loading Hospitals');
            console.error(error);
          }
        }
      });
  }

  FilterHospitals(): void {
    let filtered = [...this.hospitalsOrg];
    if (this.districtSelected && this.districtSelected.length > 0) {
      const selectedDistrictIds = this.districtSelected.map(d => d.districtId);
      filtered = filtered.filter(h =>
        selectedDistrictIds.includes(h.districtId)
      );
    }

    if (this.hospitalTypeSelected && this.hospitalTypeSelected.length > 0) {
      const selectedTypeIds = this.hospitalTypeSelected.map(t => t.typeId);
      filtered = filtered.filter(h =>
        selectedTypeIds.includes(h.typeId)
      );
    }

    this.hospitals = filtered;
  }

  generateDeviceList(): any {
    // this.loadDevicesAnalyzerNonAnalyzers()
    this.FilterRecordDateWise();
  }

  loadDevicesAnalyzerNonAnalyzers(): void {
    // const hospitalIds = this.hospitalSelected.map(h => h.hospitalId);
    // let params = new HttpParams();
    // hospitalIds.forEach(id => {
    //   params = params.append('hospitalIds', id);
    // });
    // params = params.set('category', this.categorySelected);
    this.http.get(`${this.baseUrl}/reporting/device-list`)
      .subscribe({
        next: (res: any) => {
          if (res.length > 0) {

            this.devicesList_All = res.map((row: { categoryId: string; }) => {
              const ids = row.categoryId
                ? row.categoryId.split(',').map((id: string) => +id.trim())
                : [];

              return {
                ...row,
                selectedCategories: this.reportCategory.filter(cat => ids.includes(cat.id)),
                hasCategory: false
              };
            });

            // Contains No Non-Lis
            this.deviceList_Not_Non_Lis = this.devicesList_All.filter(row =>
              row.categoryName != 'Non- LIS Compatible Device');

            this.filteredDevicesList = this.deviceList_Not_Non_Lis;

          } else {
            // this.toastr.warning('No Records Found')
          }
        }, error: (error) => {
          if (error.error.status == 'Failed')
            // this.toastr.warning(error.error.message)
          console.error(error);
        }
      })
  }

  // updateFilter(event: Event) {
  //   const val = (event.target as HTMLInputElement).value.toLowerCase();
  //   // simple global filter: checks all values
  //   this.filteredDevicesList = this.deviceListWithOut_Non_List.filter(row =>
  //     Object.values(row)
  //       .join(' ')
  //       .toLowerCase()
  //       .includes(val)
  //   );
  // }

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

  updateSelectCateg(row: any): void {
    const selected = row.selectedCategories;
    // console.log(category)
    row.hasCategory = true;

    const NON_LIS_ID = 7;

    if (!selected) return;

    const hasNonLis = selected.some((item: any) => item.id === NON_LIS_ID);

    if (hasNonLis && selected.length > 1) {
      // If Non Lis is selected along with others, keep only Non Lis
      row.selectedCategories = selected.filter((item: any) => item.id === NON_LIS_ID);
    }

    if (!hasNonLis && selected.length > 0) {
      // If others are selected and user selects Non Lis afterward
      const nonLisItem = selected.find((item: any) => item.id === NON_LIS_ID);
      if (nonLisItem) {
        row.selectedCategories = selected.filter((item: any) => item.id !== NON_LIS_ID);
      }
    }

    row.hasCategory = row.selectedCategories.length > 0;

  }

  updateSelectRemarks(row: any): void {

    row.hasCategory = true;
  }

  hanldeOnSubmit(): void {
    const confirmed = window.confirm('Are you sure you want to submit?');

    if (!confirmed)
      return;
    else {

      const createdBy = JSON.parse(this.sessionDtl ?? '{}').userName;
      const payload = this.filteredDevicesList.filter(row => row.hasCategory === true)
        .map(row => ({
          id: row.id,
          hospitalId: row.hospitalId,
          barcode: row.barcode,
          deviceId: row.deviceId,
          deviceName: row.deviceName,
          categoryId: row.selectedCategories.map((c: { id: number; }) => c.id).join(', '),
          categoryName: row.selectedCategories.map((c: { categoryName: string; }) => c.categoryName).join(', '),
          remarks: row.remarks,
          userName: createdBy
        }))

      console.log('payload: ', payload);

      this.http.post(`${this.baseUrl}/reporting/add-report`, payload)
        .subscribe({
          next: (response: any) => {
            if (response.status == 'Success') {
              this.toastr.success(response.message);
              // this.generateDeviceList();
            }
          },
          error: (error) => {
            this.toastr.warning('Some thing went wrong.');
            console.error('api Error:', error);
          }
        })
    }
  }

  // hanldeOnCancel(): void {
  //   const confirmed = window.confirm('Are you sure you want to cancel?');

  //   if (!confirmed)
  //     return
  //   else {

  //   }
  // }


  FilterRecordDateWise() {
    // console.log(this.filteredDevicesList);
    // console.log(this.hospitalSelected);
    const selectedDistrictId = this.districtSelected.map(d => d.districtId);
    const selectedHospitalTypeId = this.hospitalTypeSelected.map(t => t.typeId);
    const selectedHospitalId = this.hospitalSelected.map(h => h.hospitalId);
    const selectedDeviceName = this.deviceSelected; // Category Name 
    const selectedCategoryName = this.categorySelected; // Category Name 
    console.log(selectedDeviceName);

    const matches = (value: string, selected: string[] | string, isPartial: boolean = false): boolean => {
      if (isPartial) {
        // Ensure selected is a string before calling .toLowerCase()
        if (typeof selected !== 'string' || !selected.trim()) return true;
        return value?.toLowerCase().includes(selected.toLowerCase());
      }

      // Handle selected as array
      const selectedArray = Array.isArray(selected) ? selected : [];
      return !selectedArray.length || selectedArray.includes(value);
    };

    // Decides which list to consider
    const list = !this.categorySelected.includes('Non- LIS Compatible Device')
      ? this.deviceList_Not_Non_Lis : this.devicesList_All;

    this.filteredDevicesList = list.filter(item => {
      const isAnalyzerSelected = this.deviceSelected === 'Analyzer';
      const isNonAnalyzerSelected = this.deviceSelected === 'Non-Analyzer';

      const deviceNameMatches =
        !this.deviceSelected || // no selection
        (isAnalyzerSelected && item.deviceName === 'Analyzer') ||
        (isNonAnalyzerSelected && item.deviceName !== 'Analyzer');


      return (
        matches(item.hospitalId, selectedHospitalId) &&
        matches(item.districtId, selectedDistrictId) &&
        matches(item.hospitalTypeId, selectedHospitalTypeId) &&
        deviceNameMatches &&
        matches(item.categoryName, selectedCategoryName, true) // partial match for string
      );
    });

    this.toastr.success('List is filtered!');
  }

  exportToExcel(): void {
      const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.filteredDevicesList);
      const wb: XLSX.WorkBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Device_Report_Area');
  
      const excelBuffer: any = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      const blob: Blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
      const dateTime = new Date().toISOString().split('T');
      const formattedDateTime = `${dateTime[0]} ${dateTime[1].split('.')[0]}`;
  
      FileSaver.saveAs(blob, `Device_Report_Area_${formattedDateTime}.xlsx`);
    }
}
