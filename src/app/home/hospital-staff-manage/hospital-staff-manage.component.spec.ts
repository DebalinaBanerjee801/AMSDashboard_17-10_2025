import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalStaffManageComponent } from './hospital-staff-manage.component';

describe('HospitalStaffManageComponent', () => {
  let component: HospitalStaffManageComponent;
  let fixture: ComponentFixture<HospitalStaffManageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HospitalStaffManageComponent]
    });
    fixture = TestBed.createComponent(HospitalStaffManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
