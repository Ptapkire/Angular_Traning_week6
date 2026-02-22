import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConferenceTopicsComponent } from './conference-topics.component';

describe('ConferenceTopicsComponent', () => {
  let component: ConferenceTopicsComponent;
  let fixture: ComponentFixture<ConferenceTopicsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConferenceTopicsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConferenceTopicsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
