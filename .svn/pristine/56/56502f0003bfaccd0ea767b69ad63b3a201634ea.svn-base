import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

// Interface for Dashboard Response
export interface DashboardResponse {
  analyzer: {
    hospitalCount: number;
    deviceCount: number;
    dataReceiveCount: number;
    dataTransferCount: number;
    receiveDataTime: string;
    transferDataTime: string;
  };
  non_analyzer: {
    hospitalCount: number;
    deviceCount: number;
    dataReceiveCount: number;
    dataTransferCount: number;
    receiveDataTime: string;
    transferDataTime: string;
  };
  assetStatus: AssetStatusItem[];
}

interface AssetStatusItem {
  assetStatus: string;
  totalCount: number;
}

interface AssetReportSummaryAssetCondition {
  totalAssets: { assetStatus: string; totalCount: number } | null;
  lisSupportBreakdown: { assetStatus: string; totalCount: number }[];
  wipStatus: { assetStatus: string; totalCount: number }[];
  conditionBreakdown: { assetStatus: string; totalCount: number }[];
}

export interface HospitalSummary {
  hospitalId: number;
  hospitalCode: number;
  hospitalName: string;
  hospitalTypeId: number;
  hospitalTypeCode: string;
  districtId: number;
  districtName: string;
  deviceCount: number;
}

export interface AnalyzerSummary {
  deviceId: number;
  deviceName: string;
  hospitalName: string;
  status: string;
  serialNumber?: string;
  modelName?: string;
  installationDate?: string;
}

export interface DeviceDetail {
  id: string;
  barcode: string;
  zoneName: string;
  districtId: string;
  districtName: string;
  blockId: string;
  blockName: string;
  hospitalTypeId: string;
  hospitalTypeName: string;
  hospitalId: string;
  hospitalName: string;
  phaseName: string;
  latitude: string;
  longitude: string;
  buildingId: string;
  buildingName: string;
  departmentId: string;
  departmentName: string;
  floor: string;
  serviceTypeId: string;
  serviceTypeName: string;
  deviceTypeId: string;
  deviceTypeName: string;
  makeId: string;
  makeName: string;
  modelId: string;
  modelName: string;
  serialName: string;
  category: string;
  manufactureDate: string;
  installationDate: string;
  warrantyAmc: string;
  startDate: string;
  endDate: string;
  vendorName: string;
  vendorEmail: string;
  assetCondition: string;
  assetRemarks: string;
  executiveId: string;
  executiveName: string;
  assetCreatedDate: string;
  lisCommStatus: string;
  lanConStatus: string;
  internetStatus: string;
  hmisStatus: string;
  desktopStatus: string;
}

export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}

export interface AssetStatusCount {
  assetStatus: string;
  totalCount: number;
}

export interface AssetStatusSummary {
  zoneName: string;
  districtId: string;
  districtName: string;
  blockid: string;
  blockname: string;
  hospitalTypeId: number;
  hospitalTypeName: string;
  hospitalId: string;
  hospitalName: string;
  latitude: string;
  longitude: string;
  assetCount: string;
}

export interface AssetDetail {
  id: string;
  barcode: string;
  zoneName: string;
  districtId: string;
  districtName: string;
  blockId: string;
  blockName: string;
  hospitalTypeId: string;
  hospitalTypeName: string;
  hospitalId: string;
  hospitalName: string;
  phaseName: string;
  latitude: string;
  longitude: string;
  buildingId: string;
  buildingName: string;
  departmentId: string;
  departmentName: string;
  floor: string;
  serviceTypeId: string;
  serviceTypeName: string;
  deviceTypeId: string;
  deviceTypeName: string;
  makeId: string;
  makeName: string;
  modelId: string;
  modelName: string;
  serialName: string;
  category: string;
  manufactureDate: string;
  installationDate: string;
  warrantyAmc: string;
  startDate: string;
  endDate: string;
  vendorName: string;
  vendorEmail: string;
  assetCondition: string;
  assetRemarks: string;
  executiveId: string;
  executiveName: string;
  assetCreatedDate: string;
  lisCommStatus: string;
  lanConStatus: string;
  internetStatus: string;
  hmisStatus: string;
  desktopStatus: string;
}

export interface AssetSendReceiveDetails {
  barcode: string;
  assetRegisteredDate: string;
  assetInstallationDate: string;
  assetInstallationRemarks: string | null;
  lastReceivedDateTime: string;
  lastSendDateTime: string;
  totalReceivedCount: string;
  totalSendCount: string;
  todaysReceivedCount: string;
  todaysSendCount: string;
}

export interface ReportSummaryResponse {
  hospitalsRegistered: string;
  phases: PhaseInfo[];
  totalAssetRegistered: string;
  devices: DeviceTypeInfo[];
  assetConditions: AssetConditionInfo[];
}

export interface PhaseInfo {
  phaseName: string;
  phaseCount: string;
}

export interface DeviceTypeInfo {
  deviceType: string;
  deviceCount: string;
}

export interface AssetConditionInfo {
    assetConditionType: string;
    assetConditionCount: string;
}

export interface HospitalDetail {
  zoneName: string;
  districtId: string;
  districtName: string;
  blockId: string;
  blockName: string;
  hospitalTypeId: string;
  hospitalTypeName: string;
  hospitalId: string;
  hospitalName: string;
  assetCount: string;
}

export interface PhaseSummaryDetail {
  zoneName: string;
  districtId: string;
  districtName: string;
  blockId: string;
  blockName: string;
  hospitalTypeId: string;
  hospitalTypeName: string;
  hospitalId: string;
  hospitalName: string;
  phaseName: string;
  assetCount: string;
}
export interface AssetConditionSummaryDetail {
  zoneName: string;
  districtId: string;
  districtName: string;
  blockId: string;
  blockName: string;
  hospitalTypeId: string;
  hospitalTypeName: string;
  hospitalId: string;
  hospitalName: string;
  // phaseName: string;
  assetCount: string;
}

export interface TechStatusDetail {
  zoneName: string;
  districtId: string;
  districtName: string;
  blockId: string;
  blockName: string;
  hospitalTypeId: string;
  hospitalTypeName: string;
  hospitalId: string;
  hospitalName: string;
  barcode: string;
  makeId: number;
  makeName: string;
  modelId: number;
  modelName: string;
  lisCommStatus: string;
  lanConStatus: string;
  hmisStatus: string;
  desktopStatus: string;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private baseUrl = `${environment.apiUrl}/app/Dashboard`;
  private baseUrlDashboardReport = `${environment.apiUrl}/app/Dashoard`;

  constructor(private http: HttpClient) { }

  // Get Dashboard Data
  getDashboardData(): Observable<DashboardResponse> {
    return this.http.get<DashboardResponse>(`${this.baseUrl}`);
  }

  // Get Hospital Summary Data
  getHospitalSummary(deviceType: string): Observable<ApiResponse<HospitalSummary[]>> {
    return this.http.get<ApiResponse<HospitalSummary[]>>(`${this.baseUrl}/analyzer-non-analyzer/summary/${deviceType}`);
  }

  // Get Device Details
  getDeviceDetails(deviceType: string): Observable<ApiResponse<DeviceDetail[]>> {
    return this.http.get<ApiResponse<DeviceDetail[]>>(`${this.baseUrl}/report-summary-device/all/${deviceType}`);
  }

  // Get Hospital Device Details
  getHospitalDevices(hospitalId: number, deviceType: string): Observable<ApiResponse<DeviceDetail[]>> {
    return this.http.get<ApiResponse<DeviceDetail[]>>(`${this.baseUrl}/analyzer-non-analyzer/detail/${hospitalId}/${deviceType}`);
  }

  // getAssetStatusSummary(status: 'active' | 'installed'): Observable<ApiResponse<AssetStatusSummary[]>> {
  //   return this.http.get<ApiResponse<AssetStatusSummary[]>>(`${this.baseUrlDashboardReport}Report/asset-active-in-active-summary?status=${status}`);
  // }

  // Fetch asset status summary
  getAssetStatusSummary(status: 'active' | 'installed' | 'installed recently' | 'not installed' | 'total'): Observable<ApiResponse<AssetStatusSummary[]>> {
    return this.http.get<ApiResponse<AssetStatusSummary[]>>(`${this.baseUrlDashboardReport}Report/asset-active-in-active-summary?status=${status}`);
  }

  getAssetStatusDetails(status: 'active' | 'installed' | 'installed recently' | 'not installed' | 'total', hospitalId: string): Observable<ApiResponse<AssetDetail[]>> {
    return this.http.get<ApiResponse<AssetDetail[]>>(`${this.baseUrlDashboardReport}Report/asset-active-in-active-summary-details?status=${status}&hospitalId=${hospitalId}`);
  }

  getAssetSendReceiveDetails(barcode: string): Observable<ApiResponse<AssetSendReceiveDetails>> {
    return this.http.get<ApiResponse<AssetSendReceiveDetails>>(`${this.baseUrlDashboardReport}Report/asset-active-in-active-send-received-report?barcode=${barcode}`);
  }

  getAssetStatusCount(pDate: string): Observable<ApiResponse<AssetStatusCount[]>> {
    const params = new HttpParams().set('pDate', pDate);
    return this.http.get<ApiResponse<AssetStatusCount[]>>(`${this.baseUrlDashboardReport}Report/asset-active-in-active-count`, { params });
}

  getReportSummaryCount(type: 'daily' | 'all', date?: string): Observable<ApiResponse<ReportSummaryResponse>> {
    const baseUrl = `${this.baseUrl}/report-summary-count`;
    let url = `${baseUrl}/${type}`;
    if (type === 'daily' && date) {
      url += `?currDate=${encodeURIComponent(date)}`;
    }
    return this.http.get<ApiResponse<ReportSummaryResponse>>(url);
  }

  getHospitalList(type: 'daily' | 'all', date?: string): Observable<ApiResponse<HospitalDetail[]>> {
    const baseUrl = `${this.baseUrl}/report-summary-hospital`;
    let url = `${baseUrl}/${type}`;
    if (type === 'daily' && date) {
      url += `?currDate=${encodeURIComponent(date)}`;
    }
    return this.http.get<ApiResponse<HospitalDetail[]>>(url);
  }

  getReportSummaryDevice(type: 'daily' | 'all', deviceType: 'Analyzer' | 'Non-Analyzer', date?: string): Observable<ApiResponse<DeviceDetail[]>> {
    const baseUrl = `${this.baseUrl}/report-summary-device`;
    let url = `${baseUrl}/${type}/${deviceType}`;
    if (type === 'daily' && date) {
      url += `?currDate=${encodeURIComponent(date)}`;
    }
    return this.http.get<ApiResponse<DeviceDetail[]>>(url);
  }

  getReportSummaryAsset(type: 'daily' | 'all', date?: string): Observable<ApiResponse<AssetDetail[]>> {
    let url = `${this.baseUrl}/report-summary-asset/${type}`;
    if (type === 'daily' && date) {
      url += `?currDate=${encodeURIComponent(date)}`;
    }
    return this.http.get<ApiResponse<AssetDetail[]>>(url);
  }

  getReportSummaryPhase(type: 'daily' | 'all', phaseType: string, date?: string): Observable<ApiResponse<PhaseSummaryDetail[]>> {
    let url = `${this.baseUrl}/report-summary-phase/${type}/${phaseType}`;
    if (type === 'daily' && date) {
      url += `?currDate=${encodeURIComponent(date)}`;
    }
    return this.http.get<ApiResponse<PhaseSummaryDetail[]>>(url);
  }

  getReportSummaryAssetCondition(type: 'daily' | 'all', conditionType: string, date?: string): Observable<ApiResponse<AssetConditionSummaryDetail[]>> {
    let url = `${this.baseUrl}/report-summary-assetcondition/${type}/${conditionType}`;
    if (type === 'daily' && date) {
      url += `?currDate=${encodeURIComponent(date)}`;
    }
    return this.http.get<ApiResponse<AssetConditionSummaryDetail[]>>(url);
  }
// New API for Asset Condition Summary
  getAssetReportSummaryAssetCondition(type: string, date?: string): Observable<{ status: string; message: string; data: AssetReportSummaryAssetCondition }> {
    let url = `${this.baseUrlDashboardReport}Report/asset-condition-summary`;
    if (type === 'daily' && date) {
      url += `?pDate=${date}`;
    }
    return this.http.get<{ status: string; message: string; data: AssetReportSummaryAssetCondition }>(url);
  }

  getReportTechStatusList(params: {
    listType: string;
    lisCommStatus?: string;
    lanConStatus?: string;
    hmisStatus?: string;
    desktopStatus?: string;
  }): Observable<ApiResponse<TechStatusDetail[]>> {
    const queryParams = new URLSearchParams();
    queryParams.append('listType', params.listType);
    if (params.lisCommStatus) queryParams.append('lisCommStatus', params.lisCommStatus);
    if (params.lanConStatus) queryParams.append('lanConStatus', params.lanConStatus);
    if (params.hmisStatus) queryParams.append('hmisStatus', params.hmisStatus);
    if (params.desktopStatus) queryParams.append('desktopStatus', params.desktopStatus);

    return this.http.get<ApiResponse<TechStatusDetail[]>>(`${this.baseUrl}/report-tech-status-list?${queryParams}`);
  }
}