// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-directives-task',
//   imports: [],
//   templateUrl: './directives-task.html',
//   styleUrl: './directives-task.css',
// })
// export class DirectivesTask {}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-directives-task',
  standalone: true,                 
  imports: [CommonModule],        
  templateUrl: './directives-task.html',
  styleUrl: './directives-task.css', 
})
export class DirectivesTaskComponent {

  users = [
    { name: 'John', age: 25, status: 'active' },
    { name: 'Sara', age: 22, status: 'inactive' },
    { name: 'Jomaina', age: 50, status: 'sleeping'},
    { name: 'Iram', age: 60, status: 'eating'}
  ];

}
