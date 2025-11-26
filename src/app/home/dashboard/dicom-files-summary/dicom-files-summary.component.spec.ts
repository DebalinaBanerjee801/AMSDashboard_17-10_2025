import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DicomFilesSummaryComponent } from './dicom-files-summary.component';

describe('DicomFilesSummaryComponent', () => {
  let component: DicomFilesSummaryComponent;
  let fixture: ComponentFixture<DicomFilesSummaryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DicomFilesSummaryComponent]
    });
    fixture = TestBed.createComponent(DicomFilesSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
