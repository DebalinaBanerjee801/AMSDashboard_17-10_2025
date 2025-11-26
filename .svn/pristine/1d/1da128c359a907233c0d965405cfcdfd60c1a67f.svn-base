import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { AnalyzerOverviewComponent } from './analyzer-overview/analyzer-overview.component';
import { NonAnalyzerOverviewComponent } from './non-analyzer-overview/non-analyzer-overview.component';
import { AnalyzerReportViewComponent } from './analyzer-report-view/analyzer-report-view.component';
import { DicomFilesComponent } from './dicom-files/dicom-files.component';
import { DicomViewerComponent } from 'src/app/dicom-viewer/dicom-viewer.component';
import { DicomFilesSummaryComponent } from './dicom-files-summary/dicom-files-summary.component';
import { DashboardAssetComponent } from '../dashboard-asset/dashboard-asset.component';
// import { DashboardAssetComponent } from '../dashboard-asset/dashboard-asset.component';

const routes: Routes = [
  { path: '', component: DashboardAssetComponent }, // /home/dashboard
  // { path: 'dashboard-asset', component: DashboardAssetComponent }, // /home/dashboard
  // { path: 'dashboard-new', component: DashboardAssetNewComponent }, // /home/dashboard-new
  { path: 'analyzer', component: AnalyzerOverviewComponent }, // /home/dashboard/analyzer-overview
  { path: 'non-analyzer', component: NonAnalyzerOverviewComponent }, // /home/dashboard/non-analyzer-overview
  // { path: 'analyzer-overview/reports', component: AnalyzerReportViewComponent }, // /home/dashboard/analyzer-overview/reports
  // { path: 'non-analyzer-overview/reports', component: AnalyzerReportViewComponent }, // /home/dashboard/analyzer-overview/reports
  { path: ':type/reports', component: AnalyzerReportViewComponent },
  { path: 'dicom-files-summary', component: DicomFilesSummaryComponent},
  { path: 'dicom-files', component: DicomFilesComponent },
  // { path: 'dicom-files/view/:hospital_code/:barcode/:patient_id/:file_name', component: DicomViewerComponent },
  { path: 'dicom-files/view', component: DicomViewerComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
