export interface ApiResponse<T> {
    status: string;
    message: string;
    data: T;
}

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

export interface AssetStatusItem {
    assetStatus: string;
    totalCount: number;
}

export interface ReportSummaryResponse {
    hospitalsRegistered: string;
    totalAssetRegistered: string;
    phases: PhaseInfo[];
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
