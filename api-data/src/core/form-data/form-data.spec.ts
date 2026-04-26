import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductFormData } from './form-data';

describe('ProductFormData', () => {
  let component: ProductFormData;
  let fixture: ComponentFixture<ProductFormData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductFormData],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductFormData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
