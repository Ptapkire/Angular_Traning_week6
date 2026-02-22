import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutUsCompComponent } from './about-us-comp.component';

describe('AboutUsCompComponent', () => {
  let component: AboutUsCompComponent;
  let fixture: ComponentFixture<AboutUsCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AboutUsCompComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutUsCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
