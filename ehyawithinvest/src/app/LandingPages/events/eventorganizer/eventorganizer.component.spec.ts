import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventorganizerComponent } from './eventorganizer.component';

describe('EventorganizerComponent', () => {
  let component: EventorganizerComponent;
  let fixture: ComponentFixture<EventorganizerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EventorganizerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EventorganizerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
