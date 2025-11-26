import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ColumnMode, DatatableComponent } from '@swimlane/ngx-datatable';
import { DashboardService } from '../../../api/dashboard.service';
import { 
  DashboardResponse, 
  HospitalSummary,
  AnalyzerSummary,
  AssetDetail,
  AssetSendReceiveDetails,
  AssetStatusItem
} from '../../../app/models/dashboard.model';

import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-dashboard-asset',
  templateUrl: './dashboard-asset.component.html',
  styleUrls: ['./dashboard-asset.component.css'],
  animations: [
      trigger('expandCollapse', [
        state('collapsed', style({ height: '0px', opacity: 0, overflow: 'hidden' })),
        state('expanded', style({ height: '*', opacity: 1 })),
        transition('collapsed <=> expanded', animate('300ms ease-in-out'))
      ])
    ]
})
export class DashboardAssetComponent implements OnInit {
  // Column definitions
  columns = [
    { prop: 'hospitalName', name: 'Hospital Name' },
    { prop: 'hospitalTypeCode', name: 'Hospital Type' },
    { prop: 'districtName', name: 'District' },
    { prop: 'deviceCount', name: 'Device Count' }
  ];

  // Table configuration
  // Counts for Analyzers section
  analyzerHospitalCount: number = 0;
  analyzerCount: number = 0;

  // Counts for Non-Analyzers section
  nonAnalyzerHospitalCount: number = 0;
  nonAnalyzerCount: number = 0;

  // Asset Status counts
  activeAssetCount: number = 0;
  installedAssetCount: number = 0;

  // Modal controls
  showHospitalModal: boolean = false;
  showAnalyzerModal: boolean = false;
  
  // New modal controls
  showReportsModal: boolean = false;
  showAssetsModal: boolean = false;
  reportType: 'daily' | 'all' = 'all';
  assetType: 'active' | 'installed' = 'active';
  
  // Data for tables
  hospitalList: HospitalSummary[] = [];
  filteredHospitalList: HospitalSummary[] = [];
  @ViewChild(DatatableComponent) table!: DatatableComponent;
  deviceList: any[] = [];
  filteredDeviceList: any[] = [];
  isRowExpanded: boolean = false;
  currentType: string = ''; // Will store 'Analyzer' or 'Non-Analyzer'
  
  // Reports data
  reportsList: any[] = [];
  filteredReportsList: any[] = [];
  reportsEntriesPerPage: number = 10;
  reportsSearchTerm: string = '';

  // Assets data
  assetsList: any[] = [];
  filteredAssetsList: any[] = [];
  assetsEntriesPerPage: number = 10;
  assetsSearchTerm: string = '';

  // Column definitions for reports
  reportsColumns = [
    { prop: 'reportId', name: 'Report ID' },
    { prop: 'hospitalName', name: 'Hospital' },
    { prop: 'deviceName', name: 'Device' },
    { prop: 'reportDate', name: 'Date' },
    { prop: 'status', name: 'Status' }
  ];

  // Column definitions for assets
  assetsColumns = [
    { 
      prop: 'hospitalName',
      name: 'Hospital Name',
      sortable: true,
      cellTemplate: 'hospitalNameTemplate'
    },
    { 
      prop: 'districtName', 
      name: 'District',
      sortable: true
    },
    { 
      prop: 'zoneName', 
      name: 'Zone',
      sortable: true
    },
    { 
      prop: 'blockname', 
      name: 'Block',
      sortable: true
    },
    { 
      prop: 'assetCount', 
      name: 'Asset Count',
      sortable: true,
      cellTemplate: 'assetCountTemplate'
    }
  ];

  // Asset Details Modal
  showAssetDetailsModal = false;
  assetDetailsList: AssetDetail[] = [];
  filteredAssetDetailsList: AssetDetail[] = [];
  assetDetailsEntriesPerPage = 10;
  assetDetailsSearchTerm = '';

  // Asset Report Summary Data
  reportAssetConditionData: any = null;
  hasLisSupported: boolean = false;
  hasNotWorkInProgress: boolean = false;
  errorMessage: string | null = null;
  type: 'daily' | 'all' = 'all';
  currentDate = new Date();

  // Asset Condition Modal
  assetConditionDetails: any[] = [];
  filteredAssetConditionDetails: any[] = [];
  showDetailsModal: boolean = false;
  selectedModalType: string = '';
  selectedModalData: any = null;
  hospitalEntriesPerPage: number = 10;
  hospitalCurrentPage: number = 1;
  detailsLoading: boolean = false;

  // Column Mode for tables
  ColumnMode = ColumnMode;

  // Column definitions for asset details
  assetDetailsColumns = [
    { 
      prop: 'barcode',
      name: 'Barcode',
      sortable: true
    },
    { 
      prop: 'hospitalName',
      name: 'Hospital Name',
      sortable: true
    },
    { 
      prop: 'departmentName',
      name: 'Department',
      sortable: true
    },
    { 
      prop: 'serviceTypeName',
      name: 'Service Type',
      sortable: true
    },
    { 
      prop: 'deviceTypeName',
      name: 'Device Type',
      sortable: true
    },
    { 
      prop: 'makeName',
      name: 'Make',
      sortable: true
    }
  ];

  // Store the selected barcode's send/receive details
  selectedBarcodeDetails: AssetSendReceiveDetails | null = null;

  // Search and pagination
  searchTerm: string = '';
  analyzerSearchTerm: string = '';
  entriesPerPage: number = 10;
  analyzerEntriesPerPage: number = 10;
  loading: boolean = false;

  constructor(
    private dashboardService: DashboardService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadDashboardData();
    this.fetchAssetConditionReportData();
  }

  private fetchAssetConditionReportData(): void {
    this.loading = true;
    this.reportAssetConditionData = null;
    this.errorMessage = null;
    this.hasLisSupported = false;
    this.hasNotWorkInProgress = false;
    
    this.dashboardService.getAssetReportSummaryAssetCondition(this.type, undefined).subscribe({
      next: (response) => {
        console.log('API Response:', response);
        if (response.status === 'Success' && response.data && response.data.totalAssets) {
          this.reportAssetConditionData = {
            totalAssets: {
              assetStatus: response.data.totalAssets.assetStatus,
              totalCount: response.data.totalAssets.totalCount
            },
            lisSupportBreakdown: (response.data.lisSupportBreakdown || []).map(item => ({
              assetStatus: this.normalizeAssetStatus(item.assetStatus, 'lis supported'),
              totalCount: item.totalCount
            })),
            wipStatus: (response.data.wipStatus || []).map(item => ({
              assetStatus: this.normalizeAssetStatus(item.assetStatus, 'not functional'),
              totalCount: item.totalCount
            })),
            conditionBreakdown: response.data.conditionBreakdown || []
          };

          // Set flags for sublist visibility
          this.hasLisSupported = this.reportAssetConditionData.lisSupportBreakdown.some(
            (item: { assetStatus: string }) => item.assetStatus.toLowerCase() === 'lis supported'
          );
          this.hasNotWorkInProgress = this.reportAssetConditionData.wipStatus.some(
            (item: { assetStatus: string }) => item.assetStatus.toLowerCase() === 'not functional'
          );
          console.log('Processed Data:', this.reportAssetConditionData);
        } else {
          this.errorMessage = response.message || 'No data found';
        }
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load data. Please try again.';
        console.error('Error fetching report data:', error);
        this.loading = false;
      }
    });
  }

  private normalizeAssetStatus(status: string, target: string): string {
    const lowerStatus = status.toLowerCase().replace(/[\s_]/g, ' ').trim();
    if (lowerStatus.includes(target)) {
      return target === 'lis supported' ? 'Lis Supported' : 'Not Functional';
    }
    return status;
  }

  private loadDashboardData(): void {
    this.dashboardService.getDashboardData().subscribe({
      next: (data: DashboardResponse) => {
        // Analyzer Data
        this.analyzerHospitalCount = data.analyzer.hospitalCount;
        this.analyzerCount = data.analyzer.deviceCount;

        // Non-Analyzer Data
        this.nonAnalyzerHospitalCount = data.non_analyzer.hospitalCount;
        this.nonAnalyzerCount = data.non_analyzer.deviceCount;

        // Asset Status Data
        data.assetStatus.forEach((status: AssetStatusItem) => {
          if (status.assetStatus === 'Active') {
            this.activeAssetCount = status.totalCount;
          } else if (status.assetStatus === 'Installed') {
            this.installedAssetCount = status.totalCount;
          }
        });
      },
      error: (error) => {
        console.error('Error fetching dashboard data:', error);
        // You might want to add error handling here (e.g., show a notification)
      }
    });
  }

  showHospitalDetails(type: string): void {
    this.currentType = type === 'analyzer' ? 'Analyzer' : 'Non-Analyzer';
    this.showHospitalModal = true;
    this.loading = true;
    this.searchTerm = '';
    
    this.dashboardService.getHospitalSummary(type).subscribe({
      next: (response) => {
        if (response.status === 'Success') {
          this.hospitalList = response.data;
          this.filteredHospitalList = [...this.hospitalList];
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching hospital details:', error);
        this.loading = false;
      }
    });
  }

  searchHospitals(event: any): void {
    const searchTerm = event.target.value.toLowerCase();
    this.filteredHospitalList = this.hospitalList.filter(hospital => 
      hospital.hospitalName.toLowerCase().includes(searchTerm) ||
      hospital.hospitalTypeCode.toLowerCase().includes(searchTerm) ||
      hospital.districtName.toLowerCase().includes(searchTerm)
    );
  }

  onEntriesChange(): void {
    // The table will automatically update due to the binding
    // Add any additional logic if needed
  }

  showAnalyzerDetails(type: string): void {
    this.currentType = type === 'analyzer' ? 'Analyzer' : 'Non-Analyzer';
    this.showAnalyzerModal = true;
    this.loading = true;
    this.analyzerSearchTerm = '';
    
    this.dashboardService.getDeviceDetails(type).subscribe({
      next: (response) => {
        if (response.status === 'Success') {
          this.deviceList = response.data;
          this.filteredDeviceList = [...this.deviceList];
        }
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error fetching device details:', error);
        this.loading = false;
      }
    });
  }

  searchAnalyzers(event: any): void {
    const searchTerm = event.target.value.toLowerCase();
    this.filteredDeviceList = this.deviceList.filter(device => 
      device.hospitalName.toLowerCase().includes(searchTerm) ||
      device.barcode.toLowerCase().includes(searchTerm) ||
      device.districtName.toLowerCase().includes(searchTerm) ||
      device.blockName.toLowerCase().includes(searchTerm)
    );
  }

  private expandedRows = new Set<string>();  // Change type to string since barcode is string

  toggleExpandRow(row: any): void {
    // Check if the row is already expanded
    const isExpanded = this.expandedRows.has(row.barcode);

    // Collapse all rows
    this.expandedRows.clear();
    this.table.rowDetail.collapseAllRows();

    // If the row was not already expanded, expand it
    if (!isExpanded) {
      this.expandedRows.add(row.barcode);
      this.table.rowDetail.toggleExpandRow(row);
    }
  }

  isExpanded(row: any): boolean {
    return this.expandedRows.has(row.barcode);
  }

  onAnalyzerEntriesChange(): void {
    // The table will automatically update due to the binding
    // Add any additional logic if needed
  }

  showHospitalDevices(row: HospitalSummary): void {
    // Close the hospital modal
    this.showHospitalModal = false;
    
    // Show the device modal with loading state
    this.showAnalyzerModal = true;
    this.loading = true;
    this.analyzerSearchTerm = '';
    
    // Use the current type (analyzer/non-analyzer) and hospital ID to fetch devices
    const deviceType = this.currentType.toLowerCase();
    this.dashboardService.getHospitalDevices(row.hospitalId, deviceType).subscribe({
      next: (response) => {
        if (response.status === 'Success') {
          this.deviceList = response.data;
          this.filteredDeviceList = [...this.deviceList];
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching hospital devices:', error);
        this.loading = false;
      }
    });
  }

  showReports(type: 'daily' | 'all'): void {
    this.router.navigate(['/home/asset-reports'], { 
      queryParams: { type: type }
    });
  }

  showAssets(type: 'active' | 'installed'): void {
    this.assetType = type;
    this.showAssetsModal = true;
    this.loading = true;
    this.assetsSearchTerm = '';
    
    this.dashboardService.getAssetStatusSummary(type).subscribe({
      next: (response) => {
        if (response.status === 'Success') {
          this.assetsList = response.data;
          this.filteredAssetsList = [...this.assetsList];
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching asset status data:', error);
        this.loading = false;
      }
    });
  }

  showAssetDetails(hospitalId: string, type: 'active' | 'installed'): void {
    this.showAssetsModal = false;
    this.showAssetDetailsModal = true;
    this.loading = true;
    this.assetDetailsSearchTerm = '';
    
    this.dashboardService.getAssetStatusDetails(type, hospitalId).subscribe({
      next: (response) => {
        if (response.status === 'Success') {
          this.assetDetailsList = response.data;
          this.filteredAssetDetailsList = [...this.assetDetailsList];
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching asset details:', error);
        this.loading = false;
      }
    });
  }

  onBarcodeClick(barcode: string): void {
    // Only for Asset Details Modal
    if (this.showAssetDetailsModal) {
      // Close all other expanded rows first
      this.assetDetailsList.forEach(asset => {
        if (asset.barcode !== barcode && this.expandedRows.has(asset.barcode)) {
          this.toggleExpandRow(asset);
        }
      });

      this.dashboardService.getAssetSendReceiveDetails(barcode).subscribe({
        next: (response) => {
          if (response.status === 'Success') {
            this.selectedBarcodeDetails = response.data;
            const row = this.assetDetailsList.find(asset => asset.barcode === barcode);
            if (row) {
              if (!this.expandedRows.has(row.barcode)) {
                this.toggleExpandRow(row);
              }
            }
          }
        },
        error: (error) => {
          console.error('Error fetching barcode details:', error);
        }
      });
    }
  }

  searchReports(event: any): void {
    const searchTerm = event.target.value.toLowerCase();
    this.filteredReportsList = this.reportsList.filter(report => 
      report.hospitalName.toLowerCase().includes(searchTerm) ||
      report.deviceName.toLowerCase().includes(searchTerm) ||
      report.reportId.toString().includes(searchTerm)
    );
  }

  searchAssets(event: any): void {
    const searchTerm = event.target.value.toLowerCase();
    this.filteredAssetsList = this.assetsList.filter(asset => 
      asset.hospitalName.toLowerCase().includes(searchTerm) ||
      asset.districtName.toLowerCase().includes(searchTerm) ||
      asset.zoneName.toLowerCase().includes(searchTerm) ||
      asset.blockname.toLowerCase().includes(searchTerm)
    );
  }

  searchAssetDetails(event: any): void {
    const searchTerm = event.target.value.toLowerCase();
    this.filteredAssetDetailsList = this.assetDetailsList.filter(asset => 
      asset.barcode.toLowerCase().includes(searchTerm) ||
      asset.hospitalName.toLowerCase().includes(searchTerm) ||
      asset.departmentName.toLowerCase().includes(searchTerm) ||
      asset.deviceTypeName.toLowerCase().includes(searchTerm)
    );
  }

  onReportsEntriesChange(): void {
    // The table will automatically update due to the binding
  }

  onAssetsEntriesChange(): void {
    // The table will automatically update due to the binding
  }

  onAssetDetailsEntriesChange(): void {
    // The table will automatically update due to the binding
  }

  closeModal(): void {
    this.showHospitalModal = false;
    this.showAnalyzerModal = false;
    this.showReportsModal = false;
    this.showAssetsModal = false;
    this.showAssetDetailsModal = false;
    this.showDetailsModal = false;
    this.assetConditionDetails = [];
    this.filteredAssetConditionDetails = [];
    this.selectedModalType = '';
    this.selectedModalData = null;
  }

  showDetails(type: string, data: any): void {
    if (type === 'Asset Condition') {
      this.selectedModalType = type;
      this.selectedModalData = data;
      this.showDetailsModal = true;
      this.detailsLoading = true;
      
      const conditionType = data.assetStatus;
      this.dashboardService.getReportSummaryAssetCondition(this.type, conditionType, this.type === 'daily' ? this.currentDate.toISOString().split('T')[0] : undefined)
        .subscribe({
          next: (response) => {
            if (response.status === 'Success') {
              this.assetConditionDetails = response.data;
              this.filteredAssetConditionDetails = [...this.assetConditionDetails];
              console.log('Asset Condition Details:', this.assetConditionDetails);
            }
            this.detailsLoading = false;
          },
          error: (error) => {
            console.error('Error loading asset condition details:', error);
            this.detailsLoading = false;
          }
        });
    }
  }

  // Add methods for handling pagination and sorting
  onHospitalPageChange(event: any): void {
    this.hospitalCurrentPage = event.offset + 1;
  }

  onSort(event: any): void {
    // Handle sorting logic if needed
  }

  updateFilter(event: any): void {
    const val = event.target.value.toLowerCase();
    
    // Filter assetConditionDetails
    this.filteredAssetConditionDetails = this.assetConditionDetails.filter(item => {
      return Object.keys(item).some((key) => {
        const value = item[key]?.toString().toLowerCase();
        return value?.includes(val);
      });
    });
  }

  navigateToReport(type: 'daily' | 'all' | 'active' | 'installed'): void {
    const routePath = `/home/dashboard/reports/${type}`;
    this.router.navigate([routePath]);
  }
}
