import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfrenceComponent } from './confrence.component';

describe('ConfrenceComponent', () => {
  let component: ConfrenceComponent;
  let fixture: ComponentFixture<ConfrenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfrenceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfrenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
