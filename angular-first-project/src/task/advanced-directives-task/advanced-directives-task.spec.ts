import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdvancedDirectivesTask } from './advanced-directives-task';

describe('AdvancedDirectivesTask', () => {
  let component: AdvancedDirectivesTask;
  let fixture: ComponentFixture<AdvancedDirectivesTask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdvancedDirectivesTask],
    }).compileComponents();

    fixture = TestBed.createComponent(AdvancedDirectivesTask);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
