import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-counter-child',
  standalone: true,
  template: `
    <div class="counter-child">
      <button (click)="increment()">Increment</button>
      <button (click)="decrement()">Decrement</button>
    </div>
  `,
  styles: [`
    .counter-child {
      display: flex;
      gap: 10px;
    }
    button {
      padding: 8px 16px;
      cursor: pointer;
    }
  `]
})
export class CounterChildComponent {
  @Input() counterValue: number = 0;
  @Output() update = new EventEmitter<number>();

  increment() {
    this.update.emit(this.counterValue + 1);
  }

  decrement() {
    this.update.emit(this.counterValue - 1);
  }
}
