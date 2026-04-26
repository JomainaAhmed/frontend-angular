import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-advanced-directives-task',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './advanced-directives-task.html',
  styleUrl: './advanced-directives-task.css',
})
export class AdvancedDirectivesTask {
  // 1. Show / Hide Paragraph
  isVisible: boolean = true;
  toggleVisibility() {
    this.isVisible = !this.isVisible;
  }

  // 2. Dynamic List Rendering & 3. Empty List Handling
  fruits: string[] = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];
  emptyData: string[] = [];

  // 4. Conditional Styling
  marks: number = 75;

  // 5. Inline Styling
  dynamicFontSize: number = 16;
  increaseFontSize() {
    this.dynamicFontSize += 2;
  }
  decreaseFontSize() {
    if (this.dynamicFontSize > 10) {
      this.dynamicFontSize -= 2;
    }
  }

  // 6. User Card List (and 14. Nested Control Flow)
  users = [
    { name: 'John Doe', age: 28, status: 'active' },
    { name: 'Jane Smith', age: 34, status: 'inactive' },
    { name: 'Sam Wilson', age: 45, status: 'active' },
    { name: 'Lucy Brown', age: 22, status: 'inactive' }
  ];
  emptyUsers = [];

  // 7. & 13. Modern Control Flow @for
  products = [
    { id: 101, name: 'Laptop', price: 999 },
    { id: 102, name: 'Smartphone', price: 699 },
    { id: 103, name: 'Tablet', price: 399 }
  ];

  // 15. @switch Task
  role: string = 'admin'; // can be 'admin', 'user', 'guest'
  setRole(newRole: string) {
    this.role = newRole;
  }
}

