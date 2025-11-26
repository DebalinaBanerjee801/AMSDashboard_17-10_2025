import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NonAnalyzerOverviewComponent } from './non-analyzer-overview.component';

describe('NonAnalyzerOverviewComponent', () => {
  let component: NonAnalyzerOverviewComponent;
  let fixture: ComponentFixture<NonAnalyzerOverviewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NonAnalyzerOverviewComponent]
    });
    fixture = TestBed.createComponent(NonAnalyzerOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
