import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CounterChildComponent } from './counter-child.component';

@Component({
  selector: 'app-counter-parent',
  standalone: true,
  imports: [CommonModule, CounterChildComponent],
  template: `
    <div class="counter-parent">
      <h3>Counter (Parent-Child)</h3>
      <p>Current Counter Value: <strong>{{ count }}</strong></p>
      <app-counter-child [counterValue]="count" (update)="onUpdate($event)"></app-counter-child>
    </div>
  `,
  styles: [`
    .counter-parent {
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 8px;
      background: #fff;
      margin-bottom: 20px;
    }
  `]
})
export class CounterParentComponent {
  count = 0;

  onUpdate(newValue: number) {
    this.count = newValue;
  }
}
