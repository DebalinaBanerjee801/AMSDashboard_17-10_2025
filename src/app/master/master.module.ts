import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MasterRoutingModule } from './master-routing.module';
import { BuildingMasterComponent } from './building-master/building-master.component';
import { HospitalMasterComponent } from './hospital-master/hospital-master.component';
import { DepartmentMasterComponent } from './department-master/department-master.component';
import { DeviceTypeMasterComponent } from './device-type-master/device-type-master.component';
import { MakeMasterComponent } from './make-master/make-master.component';
import { ModelMasterComponent } from './model-master/model-master.component';
import { FormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { ServiceTypeMasterComponent } from './service-type-master/service-type-master.component';


@NgModule({
  declarations: [
    BuildingMasterComponent,
    HospitalMasterComponent,
    DepartmentMasterComponent,
    DeviceTypeMasterComponent,
    MakeMasterComponent,
    ModelMasterComponent,
    ServiceTypeMasterComponent
  ],
  imports: [
    CommonModule,
    MasterRoutingModule,
    FormsModule,
    NgxDatatableModule
  ]
})
export class MasterModule { }
