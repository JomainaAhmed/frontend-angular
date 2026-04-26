import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Showdata } from './showdata';

describe('Showdata', () => {
  let component: Showdata;
  let fixture: ComponentFixture<Showdata>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Showdata],
    }).compileComponents();

    fixture = TestBed.createComponent(Showdata);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
