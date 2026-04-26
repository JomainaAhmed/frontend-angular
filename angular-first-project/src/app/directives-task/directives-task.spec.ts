import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirectivesTask } from './directives-task';

describe('DirectivesTask', () => {
  let component: DirectivesTask;
  let fixture: ComponentFixture<DirectivesTask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirectivesTask],
    }).compileComponents();

    fixture = TestBed.createComponent(DirectivesTask);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
