import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WealthPlansComponent } from './wealth-plans.component';

describe('WealthPlansComponent', () => {
  let component: WealthPlansComponent;
  let fixture: ComponentFixture<WealthPlansComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WealthPlansComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WealthPlansComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
