import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceProblemAreasComponent } from './device-problem-areas.component';

describe('DeviceProblemAreasComponent', () => {
  let component: DeviceProblemAreasComponent;
  let fixture: ComponentFixture<DeviceProblemAreasComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeviceProblemAreasComponent]
    });
    fixture = TestBed.createComponent(DeviceProblemAreasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
