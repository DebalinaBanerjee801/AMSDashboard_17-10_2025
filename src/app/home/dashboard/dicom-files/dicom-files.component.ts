import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

import * as cornerstone from 'cornerstone-core';
import * as dicomParser from 'dicom-parser';
import * as cornerstoneWADOImageLoader from 'cornerstone-wado-image-loader';
import * as cornerstoneTools from 'cornerstone-tools';

@Component({
  selector: 'app-dicom-files',
  templateUrl: './dicom-files.component.html',
  styleUrls: ['./dicom-files.component.css']
})

export class DicomFilesComponent implements OnInit {
  @ViewChild('dicomElement', { static: false }) dicomElement!: ElementRef;

  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
    private router: Router
  ) { };

  // dicomId: number = 1;
  private apiUrl = environment.apiUrl;
  dicomList: any[] = [];
  filteredDicomList: any[] = [];
  limit: number = 5;

  isListLoading: boolean = false;

  showDicomImage = false;
  isLoading: boolean = false;
  // loadError = ''; 

  // Headers
  districts: any[] = []; districtSelect: any[] = []
  hospitalTypes: any[] = []; hospitalTypeSelect: any[] = []; 
  hospitals: any[] = []; hospitalSelect: any[] = [];
  hospitalsOrginal: any[] = [];
  assetType: any[] = []; assetTypeSelect: any[] = [];

  fromDateFilter: string = new Date().toISOString().split('T')[0];
  toDateFilter: string = new Date().toISOString().split('T')[0];

  ngOnInit(): void {
    this.loadDistricts();
    this.loadHospitalTypes();
    this.loadHospitals();
    this.loadAssetType();
    this.loadDicomList();
  }

  loadDistricts(): void {
    this.http.get(`${this.apiUrl}/District/Getdistrict?id=0`)
      .subscribe({
        next: (data: any) => {
          if (data.length > 0)
            this.districts = data;
        }, error: (error) => {
          if (error.status >= 400) {
            this.toastr.error('Error loading Districts');
            console.error(error);
          }
        }
      });
  }

  loadHospitalTypes(): void {
    this.http.get(`${this.apiUrl}/Hospital/Type?id=0`)
      .subscribe({
        next: (data: any) => {
          if (data.length > 0)
            this.hospitalTypes = data;
        }, error: error => {
          if (error.status >= 400) {
            this.toastr.error('Error loading Type');
            console.error(error);
          }
        }
      });
  }

  loadHospitals(): void {
    // console.log(`${this.apiUrl}/Hospital?id=0`);
    this.http.get(`${this.apiUrl}/Hospital?id=0`)
      .subscribe({
        next: (data: any) => {
          if (data.length > 0) {
            this.hospitalsOrginal = data;
            this.hospitals = [...this.hospitalsOrginal];
          }
        }, error: error => {
          if (error.status >= 400) {
            this.toastr.error('Error loading Hospitals');
            console.error(error);
          }
        }
      });
  }

  loadAssetType(): void {
    // debugger;
    // console.log(`${this.apiUrl}/dicom/get-asset-type?id=0`);
    this.http.get(`${this.apiUrl}/dicom/get-asset-type/0`)
      .subscribe({
        next: (data: any) => {
          if (data.length > 0)
            // console.log(data);
            this.assetType = data;
        }, error: (error) => {
          if (error.status >= 400) {
            this.toastr.error('Error loading Asset');
            console.error(error);
          }
        }
      });
  }

  FilterHospitals(): void {
    let filtered = [...this.hospitalsOrginal];
    if (this.districtSelect && this.districtSelect.length > 0) {
      const selectedDistrictIds = this.districtSelect.map(d => d.districtId);
      filtered = filtered.filter(h =>
        selectedDistrictIds.includes(h.districtId)
      );
    }

    if (this.hospitalTypeSelect && this.hospitalTypeSelect.length > 0) {
      const selectedTypeIds = this.hospitalTypeSelect.map(t => t.typeId);
      filtered = filtered.filter(h =>
        selectedTypeIds.includes(h.typeId)
      );
    }

    this.hospitals = filtered;
  }

  loadDicomList(): void {
    this.isListLoading = true;


    this.http.get(`${this.apiUrl}/dicom/get-list/0`)
      .subscribe({
        next: (data: any) => {
          if (data.length > 0) {
            this.dicomList = data;
            this.filteredDicomList = [... data];
            // console.log(this.filteredDicomList);
          }
          else {
            this.toastr.warning('No records Found!');
          }
          this.isListLoading = false;
        }, error: (error) => {
          console.error(error);
          this.toastr.error('Error');
          this.isListLoading = false;
        }
      })
  }

  generateDicomList(): any {
    this.FilterDicomList();
  }

  FilterDicomList(): void {
    const selectedDistrictId = this.districtSelect.map(d => d.districtId);
    const selectedHospitalTypeId = this.hospitalTypeSelect.map(t => t.typeId);
    const selectedHospitalId = this.hospitalSelect.map(h => h.hospitalId);
    const selectedAsseytType = this.assetTypeSelect.map(h => h.assetTypeName);

    const fromDate = new Date(this.fromDateFilter);
    const toDate = new Date(this.toDateFilter);

    // const fromDateStr = this.fromDateFilter?.split('T')[0];
    // const toDateStr = this.toDateFilter?.split('T')[0];

    fromDate.setHours(0, 0, 0, 0);
    toDate.setHours(0, 0, 0, 0);

    const matches = (value: string, selected: string[]) =>
      !selected.length || selected.includes(value);

    this.filteredDicomList = this.dicomList.filter(item => {
      // const receivedDate = item.received_Date_time?.split('T')[0];
      const receivedDate = new Date(item.received_Date_time);
      receivedDate.setHours(0, 0, 0, 0);
      // const receivedDateStr = receivedDate?.toISOString().split('T')[0];

      // console.log('From', fromDateStr);
      // console.log('To', toDateStr);
      // console.log('Re', receivedDateStr);

      return (
        matches(item.hospitalId, selectedHospitalId) &&
        matches(item.districtId, selectedDistrictId) &&
        matches(item.hospitalTypeId, selectedHospitalTypeId) &&
        matches(item.assetName, selectedAsseytType) &&
        (!fromDate || receivedDate >= fromDate) &&
        (!toDate || receivedDate <= toDate)
      );
    });

    this.toastr.success('List is filtered!');
  }

  viewDicomFile(barcode: string, hospital_code: string, patient_id: string, file_Name: string): void {
    if (!barcode || !hospital_code || !patient_id || !file_Name) {
      console.error('Missing one or more query parameters');
      return;
    }

    const imageUrl = `${this.apiUrl}/Dicom/file?barcode=${barcode}&hospital_code=${hospital_code}&patient_id=${patient_id}&file_name=${file_Name}`;

    this.showDicomImage = true;
    this.isLoading = true;

    // Wait for modal to render before enabling cornerstone
    setTimeout(() => {
      this.loadDicomImage(imageUrl);
    }, 100); // wait 100ms
  }

  loadDicomImage(url: string) {
    cornerstoneWADOImageLoader.external.cornerstone = cornerstone;
    cornerstoneWADOImageLoader.external.dicomParser = dicomParser;

    cornerstoneTools.init();
    this.showDicomImage = true

    const element = this.dicomElement.nativeElement;
    cornerstone.enable(element);

    const imageId = `wadouri:${url}`;
    
    // debugger;
    cornerstone.loadAndCacheImage(imageId)
    .then(image => {
      cornerstone.displayImage(element, image);
      this.isLoading = false;
      // Add tools if needed
    }).catch(err => {
      // debugger;
      this.isLoading = false;
      this.toastr.warning('DICOM file could not be loaded. Please check if the file exists.');
      this.showDicomImage = false;
      console.error('Failed to load DICOM:', err);
    });
  }

  closeDicomViewModal(): void {
    this.showDicomImage = false;
    // this.loadError = '';
  }

}
