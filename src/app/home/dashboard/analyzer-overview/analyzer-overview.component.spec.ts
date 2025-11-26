import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyzerOverviewComponent } from './analyzer-overview.component';

describe('AnalyzerOverviewComponent', () => {
  let component: AnalyzerOverviewComponent;
  let fixture: ComponentFixture<AnalyzerOverviewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AnalyzerOverviewComponent]
    });
    fixture = TestBed.createComponent(AnalyzerOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
