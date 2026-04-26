import { Component } from '@angular/core';
import { ChildComponent } from "../child-component/child-component";

@Component({
  selector: 'app-parent-component',
  imports: [ChildComponent],
  templateUrl: './parent-component.html',
  styleUrls: ['./parent-component.css'],
})
export class ParentComponent {

  parentMessage: string = 'Hello from Parent Component!';
  sendDataToChild() {
    // This method can be called to send data to the child component
    // You can use a service or @ViewChild to call the child component's method
  }
}
