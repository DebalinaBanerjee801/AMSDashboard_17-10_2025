import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MasterComponent } from './master/master.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ListviewComponent } from './listview/listview.component';
import { AnalyzerlistviewComponent } from './analyzerlistview/analyzerlistview.component';
import { UserAllocatedTimeSlotComponent } from './user-allocated-time-slot/user-allocated-time-slot.component';
import { ApiAndTestIdComponent } from './api-and-test-id/api-and-test-id.component';
import { DeviceProblemAreasComponent } from './device-problem-areas/device-problem-areas.component';
import { MenuManagerComponent } from './menu-manager/menu-manager.component';
import { MenuPermissionComponent } from './menu-permission/menu-permission.component';
import { DicomViewerComponent } from '../dicom-viewer/dicom-viewer.component';
import { GrievanceComponent } from './grievance/grievance.component';
import { ZonalComponent } from './zonal/zonal.component';
import { ZonalMemberComponent } from './zonal-member/zonal-member.component';
import { GrievanceAssignComponent } from './grievance-assign/grievance-assign.component';
import { GrievanceAssignToListComponent } from './grievance-assign-to-list/grievance-assign-to-list.component';
import { GrievanceAssignHeadsComponent } from './grievance-assign-heads/grievance-assign-heads.component';
import { HospitalStaffManageComponent } from './hospital-staff-manage/hospital-staff-manage.component';
import { DashboardAssetComponent } from './dashboard-asset/dashboard-asset.component';
import { AssetReportSectionComponent } from './asset-report-section/asset-report-section.component';


const routes: Routes = [
  {
    path: '', component: MasterComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      // { path: 'asset-dashboard-new', component: DashboardAssetComponent },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
      },
      {
        path: 'master',
        loadChildren: () =>
          import('../master/master.module').then((m) => m.MasterModule),
      },
      { path: 'manage-user', component: ListviewComponent },
      { path: 'manage-menu', component: MenuManagerComponent },
      { path: 'manage-menu-permission', component: MenuPermissionComponent },
      { path: 'analyzerlistview', component: AnalyzerlistviewComponent },
      { path: 'user-allocated-time-slot', component: UserAllocatedTimeSlotComponent },
      { path: 'api-and-test-id', component: ApiAndTestIdComponent },
      { path: 'report-areas', component: DeviceProblemAreasComponent },
      { path: 'manage-grievance', component: GrievanceComponent },
      { path: 'manage-zone', component: ZonalComponent },
      { path: 'manage-zone-members', component: ZonalMemberComponent },
      { path: 'assign-grievance-members', component: GrievanceAssignComponent},
      { path: 'assign-grievance-heads', component: GrievanceAssignHeadsComponent},
      { path: 'grievance/assigned-list', component: GrievanceAssignToListComponent},
      { path: 'manage-hospital-staff', component: HospitalStaffManageComponent },
      { path: 'asset-reports', component: AssetReportSectionComponent }
      // { path: 'dicom-viewer', component: DicomViewerComponent },
    ]
  }
];

@NgModule({
  // imports: [RouterModule.forRoot(routes,{onSameUrlNavigation:"reload",useHash:true})],
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
