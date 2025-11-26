import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserAllocatedTimeSlotComponent } from './user-allocated-time-slot.component';

describe('UserAllocatedTimeSlotComponent', () => {
  let component: UserAllocatedTimeSlotComponent;
  let fixture: ComponentFixture<UserAllocatedTimeSlotComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UserAllocatedTimeSlotComponent]
    });
    fixture = TestBed.createComponent(UserAllocatedTimeSlotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
