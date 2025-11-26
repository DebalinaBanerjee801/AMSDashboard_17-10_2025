import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MasterComponent } from '../home/master/master.component';
import { BuildingMasterComponent } from './building-master/building-master.component';
import { HospitalMasterComponent } from './hospital-master/hospital-master.component';
import { DepartmentMasterComponent } from './department-master/department-master.component';
import { DeviceTypeMasterComponent } from './device-type-master/device-type-master.component';
import { MakeMasterComponent } from './make-master/make-master.component';
import { ModelMasterComponent } from './model-master/model-master.component';
import { ServiceTypeMasterComponent } from './service-type-master/service-type-master.component';

const routes: Routes = [
  // { path: '', component: DashboardComponent },
  { path: 'building', component: BuildingMasterComponent },
  { path: 'hospital', component: HospitalMasterComponent },
  { path: 'service-type', component: ServiceTypeMasterComponent },
  { path: 'department', component: DepartmentMasterComponent },
  { path: 'device-type', component: DeviceTypeMasterComponent },
  { path: 'make', component: MakeMasterComponent },
  { path: 'model', component: ModelMasterComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MasterRoutingModule { }
