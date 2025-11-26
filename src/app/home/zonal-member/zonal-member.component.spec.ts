import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZonalMemberComponent } from './zonal-member.component';

describe('ZonalMemberComponent', () => {
  let component: ZonalMemberComponent;
  let fixture: ComponentFixture<ZonalMemberComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ZonalMemberComponent]
    });
    fixture = TestBed.createComponent(ZonalMemberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
