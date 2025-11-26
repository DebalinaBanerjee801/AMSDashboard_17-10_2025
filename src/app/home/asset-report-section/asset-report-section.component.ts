import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DashboardService } from '../../../api/dashboard.service';
import { ReportSummaryResponse, HospitalDetail } from '../../../app/models/dashboard.model';
import { TechStatusDetail, AssetStatusCount, AssetStatusSummary, AssetDetail } from '../../../api/dashboard.service';
import { formatDate } from '@angular/common';
import { ColumnMode, DatatableComponent } from '@swimlane/ngx-datatable';

import { trigger, state, style, transition, animate } from '@angular/animations';

interface AssetReportSummaryAssetCondition {
  totalAssets: { assetStatus: string; totalCount: number } | null;
  lisSupportBreakdown: { assetStatus: string; totalCount: number }[];
  wipStatus: { assetStatus: string; totalCount: number }[];
  conditionBreakdown: { assetStatus: string; totalCount: number }[];
}

@Component({
  selector: 'app-asset-report-section',
  templateUrl: './asset-report-section.component.html',
  styleUrls: ['./asset-report-section.component.css'],
  animations: [
    trigger('expandCollapse', [
      state('collapsed', style({ height: '0px', opacity: 0, overflow: 'hidden' })),
      state('expanded', style({ height: '*', opacity: 1 })),
      transition('collapsed <=> expanded', animate('300ms ease-in-out'))
    ])
  ]
})
export class AssetReportSectionComponent implements OnInit {
  type: 'daily' | 'all' = 'all';
  currentDate: string = formatDate(new Date(), 'yyyy-MM-dd', 'en');
  maxDate: string = formatDate(new Date(), 'yyyy-MM-dd', 'en');
  loading: boolean = false;
  detailsLoading: boolean = false;
  reportData: ReportSummaryResponse | null = null;
  assetStatusCounts: AssetStatusCount[] = [];
  assetsList: AssetStatusSummary[] = [];
  filteredAssetsList: AssetStatusSummary[] = [];
  assetsEntriesPerPage: number = 10;
  assetsSearchTerm: string = '';
  showDetailsModal: boolean = false;
  selectedModalType: string = '';
  selectedModalData: any = null;
  hospitalDetails: HospitalDetail[] | null = null;
  assetDetails: any[] = [];
  assetConditionDetails: any[] = [];
  filteredAssetConditionDetails: any[] = [];
  
  showAssetDetailsModal: boolean = false;
  assetDetailsList: AssetDetail[] = [];
  filteredAssetDetailsList: AssetDetail[] = [];
  assetDetailsEntriesPerPage: number = 10;
  assetDetailsSearchTerm: string = '';
  selectedBarcodeDetails: AssetDetail | null = null;

  expandedRows: Set<string> = new Set<string>();
  selectedBarcode: string | null = null;

  reportAssetConditionData: AssetReportSummaryAssetCondition | null = null;
  showLisSupportBreakdown: boolean = false; // New state for toggling Level 2
  selectedLisSupport: string | null = null;
  selectedWipStatus: string | null = null;
  //type: string = 'all'; // or 'today', set via input or logic


  @ViewChild('myDetailRow') myDetailRow!: any;
  @ViewChild('assetTable', { static: false }) table!: DatatableComponent;

  // Datatable properties
  ColumnMode = ColumnMode;

  // Math property for use in template
  protected Math = Math;

  // Datatable configuration for Hospital List
  filteredHospitalDetails: HospitalDetail[] | null = null;
  filteredAssetDetails: any[] = [];
  hospitalEntriesPerPage: number = 10;
  hospitalCurrentPage: number = 1;
  hospitalSortColumn: string = '';
  hospitalSortDirection: 'asc' | 'desc' = 'asc';
  phaseDetails: any[] = [];
  filteredPhaseDetails: any[] = [];

  // Column definitions for hospital table
  hospitalColumns = [
    { prop: 'zoneName', name: 'Zone' },
    { prop: 'districtName', name: 'District' },
    { prop: 'blockName', name: 'Block' },
    { prop: 'hospitalTypeName', name: 'Hospital Type' },
    { prop: 'hospitalName', name: 'Hospital Name' },
    { prop: 'assetCount', name: 'Asset Count' }
  ];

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

  // assetsColumns = [
  //   { name: 'Hospital Name', prop: 'hospitalName', sortable: true, width: 300 },
  //   { name: 'District', prop: 'districtName', sortable: true },
  //   { name: 'Zone', prop: 'zoneName', sortable: true },
  //   { name: 'Block', prop: 'blockname', sortable: true },
  //   { name: 'Asset Count', prop: 'assetCount', sortable: true }
  // ];

  errorMessage: string | null = null;
  hasLisSupported: boolean = false;
  hasNotWorkInProgress: boolean = false;


  constructor(
    private route: ActivatedRoute,
    private dashboardService: DashboardService
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.type = params['type'] || 'all';
      this.loadReportData();
      this.fetchAssetConditionReportData();
    });
  }

  getRowDetailHeight(row?: any, index?: number): number {
    let baseHeight = 200; // Minimum height
    if (row) {
      const fields = [
        row.zoneName, row.districtName, row.blockName, row.buildingName,
        row.floor, row.serviceTypeName, row.assetCondition, row.assetRemarks,
        row.assetCreatedDate, row.installationDate, row.lisCommStatus,
        row.lanConStatus, row.internetStatus, row.hmisStatus, row.desktopStatus
      ].filter(field => field && field !== 'N/A').length;
      baseHeight += fields * 30; // Add 30px per non-empty field
    }
    return Math.min(baseHeight, 500); // Cap at 500px
  }

  loadReportData(): void {
    this.loading = true;
    this.dashboardService.getReportSummaryCount(this.type, this.type === 'daily' ? this.currentDate : undefined)
      .subscribe({
        next: (response) => {
          if (response.status === 'Success') {
            this.reportData = response.data;
          }
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading report data:', error);
          this.loading = false;
        }
      });

      // Load asset status counts
    this.dashboardService.getAssetStatusCount(this.currentDate)
      .subscribe({
        next: (response) => {
          if (response.status === 'Success') {
            // Filter out the "Total" status and only keep the others
            this.assetStatusCounts = response.data.filter(status => status.assetStatus !== 'Total' && status.assetStatus !== 'Active'
              && status.assetStatus !== 'Not Installed');

              console.log('Filtered Asset Status Counts:', this.assetStatusCounts);
          }
        },
        error: (error) => {
          console.error('Error loading asset status counts:', error);
        }
      });
  }

  fetchAssetConditionReportData(): void {
    this.loading = true;
    this.reportAssetConditionData = null;
    this.errorMessage = null;
    this.hasLisSupported = false;
    this.hasNotWorkInProgress = false;
    this.dashboardService.getAssetReportSummaryAssetCondition(this.type, this.type === 'daily' ? this.currentDate : undefined).subscribe({
      next: (response) => {
        console.log('API Response:', response); // Debug: Log full response
        if (response.status === 'Success' && response.data && response.data.totalAssets) {
          this.reportAssetConditionData = {
            totalAssets: {
              assetStatus: response.data.totalAssets.assetStatus, // Transform to match UI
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
            conditionBreakdown: response.data.conditionBreakdown || [] // Fallback to empty array
          };
          // Set flags for sublist visibility
          this.hasLisSupported = this.reportAssetConditionData.lisSupportBreakdown.some(
            item => item.assetStatus.toLowerCase() === 'lis supported'
          );
          this.hasNotWorkInProgress = this.reportAssetConditionData.wipStatus.some(
            item => item.assetStatus.toLowerCase() === 'not functional'
          );
          console.log('Processed Data:', this.reportAssetConditionData); // Debug: Log processed data
          console.log('hasLisSupported:', this.hasLisSupported, 'hasNotWorkInProgress:', this.hasNotWorkInProgress); // Debug: Log flags
        } else {
          this.errorMessage = response.message || 'No data found';
          console.warn('No valid data in response:', response);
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
    // Normalize assetStatus to match template's expected values
    const lowerStatus = status.toLowerCase().replace(/[\s_]/g, ' ').trim();
    if (lowerStatus.includes(target)) {
      return target === 'lis supported' ? 'Lis Supported' : 'Not Functional';
    }
    return status; // Return original if no match
  }

  // toggleLisSupportBreakdown(): void {
  //   this.showLisSupportBreakdown = !this.showLisSupportBreakdown;
  //   this.selectedLisSupport = null;
  //   this.selectedWipStatus = null;
  // }

  // toggleLisSupport(status: string): void {
  //   this.selectedLisSupport = this.selectedLisSupport === status ? null : status;
  //   this.selectedWipStatus = null;
  // }

  // toggleWipStatus(status: string): void {
  //   this.selectedWipStatus = this.selectedWipStatus === status ? null : status;
  // }

  get filteredAssetStatusCounts() {
  if (!this.assetStatusCounts) return [];

  // Show only "Installed" if type is 'all', else show "Installed Today"
  return this.assetStatusCounts.filter(status =>
    this.type === 'all'
      ? status.assetStatus === 'Installed'
      : status.assetStatus === 'Installed Today'
  );
}

  onDateChange(event: any): void {
    this.currentDate = event.target.value;
    if (this.type === 'daily') {
      this.loadReportData();
      this.fetchAssetConditionReportData();
    }
  }

  showDetails(type: string, data: any): void {
    // debugger;
    this.selectedModalType = type;
    this.selectedModalData = data;
    this.showDetailsModal = true;

    if (type === 'hospitals') {
      this.detailsLoading = true;
      this.hospitalCurrentPage = 1;
      this.hospitalSortColumn = '';
      this.hospitalSortDirection = 'asc';

      this.dashboardService.getHospitalList(this.type, this.type === 'daily' ? this.currentDate : undefined)
        .subscribe({
          next: (response) => {
            if (response.status === 'Success') {
              this.hospitalDetails = response.data;
              this.filteredHospitalDetails = [...this.hospitalDetails];
            }
            this.detailsLoading = false;
          },
          error: (error) => {
            console.error('Error loading hospital details:', error);
            this.detailsLoading = false;
          }
        });
    } else if (type === 'assets') {
      this.detailsLoading = true;
      this.hospitalCurrentPage = 1;
      this.selectedModalType = 'assets';

      this.dashboardService.getReportSummaryAsset(this.type, this.type === 'daily' ? this.currentDate : undefined)
        .subscribe({
          next: (response) => {
            if (response.status === 'Success') {
              this.assetDetails = response.data;
              this.filteredAssetDetails = [...this.assetDetails];
              console.log('Asset Details:', this.assetDetails);
            }
            this.detailsLoading = false;
          },
          error: (error) => {
            console.error('Error loading asset details:', error);
            this.detailsLoading = false;
          }
        });
    } else if (type === 'device') {
      const deviceType = data.deviceType; // Extract deviceType from the clicked device object
      this.dashboardService.getReportSummaryDevice(this.type, deviceType, this.type === 'daily' ? this.currentDate : undefined)
        .subscribe({
          next: (response) => {
            if (response.status === 'Success') {
              this.assetDetails = response.data;
              this.filteredAssetDetails = [...this.assetDetails];
              console.log('Device Details:', this.assetDetails);
            }
            this.detailsLoading = false;
          },
          error: (error) => {
            console.error('Error loading device details:', error);
            this.detailsLoading = false;
          }
        });
    } else if (type === 'phase') {
      const phaseName = data.phaseName;
      this.detailsLoading = true;
      this.dashboardService.getReportSummaryPhase(this.type, phaseName, this.type === 'daily' ? this.currentDate : undefined)
        .subscribe({
          next: (response) => {
            if (response.status === 'Success') {
              this.phaseDetails = response.data;
              this.filteredPhaseDetails = [...this.phaseDetails];
              console.log('Phase Details:', this.phaseDetails);
            }
            this.detailsLoading = false;
          },
          error: (error) => {
            console.error('Error loading phase details:', error);
            this.detailsLoading = false;
          }
        });
    } 
    // else if (type === 'Asset Condition') {
    //   // this.selectedModalType = data.assetConditionType;
    //   // debugger;
    //   const conditionType = data.assetStatus; // Extract assetConditionType from the clicked condition object
    //   this.detailsLoading = true;
    //   this.dashboardService.getReportSummaryAssetCondition(this.type, conditionType, this.type === 'daily' ? this.currentDate : undefined)
    //     .subscribe({
    //       next: (response) => {
    //         if (response.status === 'Success') {
    //           this.assetConditionDetails = response.data;
    //           this.filteredAssetConditionDetails = [...this.assetConditionDetails];
    //           console.log('Asset Condition Details:', this.assetConditionDetails);
    //         }
    //         this.detailsLoading = false;
    //       },
    //       error: (error) => {
    //         console.error('Error loading asset condition details:', error);
    //         this.detailsLoading = false;
    //       }
    //     });
    // }
  }

  closeModal(): void {
    // Close all modals and reset their states
    this.showDetailsModal = false;
    this.showAssetDetailsModal = false;
    this.isTechStatusModalVisible = false;
    
    // Reset all data
    this.selectedModalType = '';
    this.selectedModalData = null;
    this.hospitalDetails = null;
    this.filteredHospitalDetails = null;
    this.hospitalCurrentPage = 1;
    this.assetDetails = [];
    this.filteredAssetDetails = [];

    this.assetsList = [];
    this.filteredAssetsList = [];
    this.filteredAssetDetailsList = [];
    this.assetsSearchTerm = '';
    this.assetDetailsSearchTerm = '';
    this.selectedBarcodeDetails = null;
    this.phaseDetails = [];
    this.filteredPhaseDetails = [];
    this.clearExpanded();
    this.selectedBarcode = null;
    this.assetsSearchTerm = '';

    this.assetConditionDetails = [];
    this.filteredAssetDetails = [];
  }

  // Handle page changes
  onHospitalPageChange(event: any): void {
    this.hospitalCurrentPage = event.offset + 1;
  }

  // Handle sorting
  onSort(event: any): void {
    this.hospitalSortColumn = event.sorts[0].prop;
    this.hospitalSortDirection = event.sorts[0].dir;
  }

  // Filter updates
  updateFilter(event: any): void {
    const val = event.target.value.toLowerCase();

    if (this.selectedModalType === 'hospitals') {
      this.filteredHospitalDetails = this.hospitalDetails?.filter(hospital => {
        return hospital.hospitalName.toLowerCase().includes(val) ||
          hospital.zoneName.toLowerCase().includes(val) ||
          hospital.districtName.toLowerCase().includes(val) ||
          hospital.blockName.toLowerCase().includes(val) ||
          hospital.hospitalTypeName.toLowerCase().includes(val) ||
          hospital.assetCount.toString().toLowerCase().includes(val);
      }) || null;
    } else if (this.selectedModalType === 'assets') {
      this.filteredAssetDetails = this.assetDetails.filter(asset => {
        return asset.barcode.toLowerCase().includes(val) ||
          asset.hospitalName.toLowerCase().includes(val) ||
          asset.departmentName.toLowerCase().includes(val) ||
          asset.deviceTypeName.toLowerCase().includes(val) ||
          asset.makeName.toLowerCase().includes(val) ||
          asset.modelName.toLowerCase().includes(val);
      });
    } else if (this.selectedModalType === 'phase') {
      this.filteredPhaseDetails = this.phaseDetails.filter(phase => {
        return phase.hospitalName.toLowerCase().includes(val) ||
          phase.zoneName.toLowerCase().includes(val) ||
          phase.districtName.toLowerCase().includes(val) ||
          phase.blockName.toLowerCase().includes(val) ||
          phase.hospitalTypeName.toLowerCase().includes(val) ||
          phase.assetCount.toString().toLowerCase().includes(val) ||
          phase.phaseName.toLowerCase().includes(val);
      });
      
    } else if (this.selectedModalType === 'Asset Condition') {
      this.filteredAssetConditionDetails = this.assetConditionDetails.filter(condition => {
        return condition.hospitalName.toLowerCase().includes(val) ||
        condition.zoneName.toLowerCase().includes(val) ||
          condition.districtName.toLowerCase().includes(val) ||
          condition.blockName.toLowerCase().includes(val) ||
          condition.hospitalTypeName.toLowerCase().includes(val) ||
          condition.assetCount.toString().toLowerCase().includes(val) 
          // condition.phaseName.toLowerCase().includes(val);
    });
  }

    // Reset page
    this.hospitalCurrentPage = 1;
  }

  // Toggle row expansion
  toggleExpandRow(row: any): void {
    if (this.expandedRows.has(row.barcode)) {
      this.expandedRows.delete(row.barcode);
      this.table.rowDetail.toggleExpandRow(row);
    } else {
      // Clear other expanded rows first
      this.expandedRows.forEach(barcode => {
        const rowToCollapse = this.filteredAssetDetails.find(r => r.barcode === barcode);
        if (rowToCollapse) {
          this.table.rowDetail.toggleExpandRow(rowToCollapse);
        }
      });
      this.expandedRows.clear();

      // Expand the clicked row
      this.expandedRows.add(row.barcode);
      this.table.rowDetail.toggleExpandRow(row);
    }
  }

  // Check if row is expanded
  isExpanded(row: any): boolean {
    return this.expandedRows.has(row.barcode);
  }

  // Handle barcode click
  // onBarcodeClick(row: any): void {
  //   this.selectedBarcode = row.barcode;
  // }
  
  // Handle barcode click
  onBarcodeClick(barcode: string): void {
    // Only for Asset Details Modal
    if (this.showAssetDetailsModal) {
      // Close all other expanded rows first
      this.assetDetailsList.forEach(asset => {
        if (asset.barcode !== barcode && this.expandedRows.has(asset.barcode)) {
          this.toggleExpandRow(asset);
        }
      });

      // this.dashboardService.getAssetSendReceiveDetails(barcode).subscribe({
      //   next: (response) => {
      //     if (response.status === 'Success') {
      //       this.selectedBarcodeDetails = response.data;
      //       const row = this.assetDetailsList.find(asset => asset.barcode === barcode);
      //       if (row) {
      //         if (!this.expandedRows.has(row.barcode)) {
      //           this.toggleExpandRow(row);
      //         }
      //       }
      //     }
      //   },
      //   error: (error) => {
      //     console.error('Error fetching barcode details:', error);
      //   }
      // });
    }
  }

  // Handle row selection
  onSelect({ selected }: { selected: any[] }): void {
    if (selected && selected.length > 0) {
      this.toggleExpandRow(selected[0]);
    }
  }

  // Handle asset status click
  onAssetStatusClick(status: AssetStatusCount): void {
    // debugger;
    this.selectedModalType = 'assetStatus';
    this.selectedModalData = status;
    this.loading = true;
    this.showDetailsModal = true;

    // Map the status to the API-compatible value
    const apiStatus = status.assetStatus.toLowerCase() as 'active' | 'installed' | 'installed recently' | 'not installed' | 'total';

    this.dashboardService.getAssetStatusSummary(apiStatus).subscribe({
      next: (response) => {
        if (response.status === 'Success') {
          this.assetsList = response.data;
          this.filteredAssetsList = [...this.assetsList];
          console.log('Asset Status Details:', this.assetsList);
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching asset status data:', error);
        this.loading = false;
      }
    });
  }

  // Handle entries per page change
  onAssetsEntriesChange(): void {
    this.table.limit = this.assetsEntriesPerPage;
    this.table.recalculate();
  }

  // Handle entries per page change for asset details
  onAssetDetailsEntriesChange(): void {
    this.table.limit = this.assetDetailsEntriesPerPage;
    this.table.recalculate();
  }

  // Search hospitals
  // searchAssets(event: Event): void {
  //   const searchTerm = (event.target as HTMLInputElement).value.toLowerCase();
  //   this.assetsSearchTerm = searchTerm;
  //   this.filteredAssetsList = this.assetsList.filter(asset =>
  //     asset.hospitalName.toLowerCase().includes(searchTerm) ||
  //     asset.districtName.toLowerCase().includes(searchTerm) ||
  //     asset.zoneName.toLowerCase().includes(searchTerm) ||
  //     asset.blockname.toLowerCase().includes(searchTerm)
  //   );
  // }

  // Search assets
  searchAssets(event: Event): void {
    const searchTerm = (event.target as HTMLInputElement).value.toLowerCase();
    this.assetsSearchTerm = searchTerm;
    this.filteredAssetsList = this.assetsList.filter(asset =>
      asset.hospitalName.toLowerCase().includes(searchTerm) ||
      asset.districtName.toLowerCase().includes(searchTerm) ||
      asset.zoneName.toLowerCase().includes(searchTerm) ||
      asset.blockname.toLowerCase().includes(searchTerm)
    );
  }

  // Search asset details
  searchAssetDetails(event: Event): void {
    const searchTerm = (event.target as HTMLInputElement).value.toLowerCase();
    this.assetDetailsSearchTerm = searchTerm;
    this.filteredAssetDetailsList = this.assetDetailsList.filter(asset =>
      asset.barcode.toLowerCase().includes(searchTerm) ||
      asset.hospitalName.toLowerCase().includes(searchTerm) ||
      asset.departmentName.toLowerCase().includes(searchTerm) ||
      asset.serviceTypeName.toLowerCase().includes(searchTerm) ||
      asset.deviceTypeName.toLowerCase().includes(searchTerm) ||
      asset.makeName.toLowerCase().includes(searchTerm)
    );
  }

  // Show asset details
  showAssetDetails(hospitalId: number, assetStatus: string | undefined): void {
    if (!assetStatus) return;
    
    // First reset all states
    this.closeModal();
    
    // Then set up the asset details modal
    this.showAssetDetailsModal = true;
    this.loading = true;
    this.assetDetailsSearchTerm = '';
    this.selectedBarcodeDetails = null;
    this.expandedRows.clear();

    const apiStatus = assetStatus.toLowerCase() as 'active' | 'installed' | 'installed recently' | 'not installed' | 'total';

    this.dashboardService.getAssetStatusDetails(apiStatus, hospitalId.toString()).subscribe({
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


  // Clear expanded rows
  clearExpanded(): void {
    this.expandedRows.clear();
  }

  // Tech Status data
  techStatusList: TechStatusDetail[] = [];
  selectedTechStatusType: 'lis' | 'lan' | 'hmis' | 'desktop' | null = null;
  selectedStatus: string = '';
  isTechStatusModalVisible: boolean = false;

  // Status options for different types
  readonly statusOptions: {
    [key: string]: Array<{value: string, label: string}>
  } = {
    'lis': [
      { value: '', label: 'All' },
      { value: 'Supported', label: 'Supported' },
      { value: 'Not Supported', label: 'Not Supported' }
    ],
    'lan': [
      { value: '', label: 'All' },
      { value: 'Yes', label: 'Available' },
      { value: 'No', label: 'Not Available' }
    ],
    'hmis': [
      { value: '', label: 'All' },
      { value: 'Yes', label: 'Available' },
      { value: 'No', label: 'Not Available' }
    ],
    'desktop': [
      { value: '', label: 'All' },
      { value: 'Yes', label: 'Available' },
      { value: 'No', label: 'Not Available' }
    ]
  };

  openTechStatusModal(type: 'lis' | 'lan' | 'hmis' | 'desktop'): void {
    this.selectedTechStatusType = type;
    this.selectedStatus = '';
    this.loadTechStatusData();
    this.isTechStatusModalVisible = true;
  }

  onStatusChange(): void {
    this.loadTechStatusData();
  }

  getStatus(row: any): string {
    if (this.selectedTechStatusType === 'lis') {
      return row.lisCommStatus;
    }
    if (this.selectedTechStatusType === 'lan') {
      return row.lanConStatus === 'Yes' ? 'Available' : 'Not Available';
    }
    return row[this.selectedTechStatusType + 'Status'] === 'Yes' ? 'Available' : 'Not Available';
  }

  getStatusClass(row: any): string {
    // debugger;
    if (this.selectedTechStatusType === 'lis') {
      return row.lisCommStatus === 'Supported' ? 'bg-success' : 'bg-danger';
    }
    if (this.selectedTechStatusType === 'lan') {
      return row.lanConStatus === 'Yes' ? 'bg-success' : 'bg-danger';
    }
    return row[this.selectedTechStatusType + 'Status'] === 'Yes' ? 'bg-success' : 'bg-danger';
  }

  loadTechStatusData(): void {
    let params: any = { listType: 'techStatus' };
    // debugger;
    if (this.selectedStatus) {
      switch (this.selectedTechStatusType) {
        case 'lis':
          params.lisCommStatus = this.selectedStatus;
          break;
        case 'lan':
          params.lanConStatus = this.selectedStatus;
          break;
        case 'hmis':
          params.hmisStatus = this.selectedStatus;
          break;
        case 'desktop':
          params.desktopStatus = this.selectedStatus;
          break;
      }
    }

    this.detailsLoading = true;
    this.dashboardService.getReportTechStatusList(params)
      .subscribe({
        next: (response) => {
          if (response.status === 'Success') {
            this.techStatusList = response.data;
            console.log('Tech Status Details:', this.techStatusList);
          } else if (response.status === 'Failed' && response.message === 'No data found.') {
            // Handle the "No data found" case
            this.techStatusList = []; // or set to null, depending on your needs
            console.warn('No tech status data found:', response.message);
            // Optionally, show a user-friendly message to the user, e.g., using a toast or alert
            // Example: this.toastrService.warning('No data found for the selected criteria.');
          }
          this.detailsLoading = false;
        },
        error: (error) => {
          console.error('Error loading tech status details:', error);
          this.techStatusList = []; // Reset the list on error
          // Optionally, show an error message to the user
          // Example: this.toastrService.error('Failed to load tech status details.');
          this.detailsLoading = false;
        }
      });
}
}
