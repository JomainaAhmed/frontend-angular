import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-data-binding-task',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-binding-task.component.html',
  styles: [`
    .active {
      font-weight: bold;
      color: green;
      border: 2px solid green;
      padding: 10px;
      margin: 10px 0;
    }
    .task-container {
      padding: 20px;
      border: 1px solid #ccc;
      margin: 20px;
      border-radius: 8px;
      background-color: white;
    }
    button {
      margin: 5px;
      padding: 8px 16px;
      cursor: pointer;
    }
    input {
      display: block;
      margin: 10px 0;
      padding: 8px;
    }
  `]
})
export class DataBindingTaskComponent {
  title: string = 'Angular';
  isActive: boolean = true;
  isError: boolean = false;

  handleClick() {
    alert('Button clicked! Handling event binding.');
    console.log('handleClick() called');
  }

  toggleActive() {
    this.isActive = !this.isActive;
  }

  toggleError() {
    this.isError = !this.isError;
  }
}
