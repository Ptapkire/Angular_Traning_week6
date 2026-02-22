import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvestwellComponent } from './investwell.component';

describe('InvestwellComponent', () => {
  let component: InvestwellComponent;
  let fixture: ComponentFixture<InvestwellComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InvestwellComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InvestwellComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
