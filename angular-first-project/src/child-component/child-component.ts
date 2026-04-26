import { DataBinding } from './../app/data-binding/data-binding';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ParentComponent } from '../parent-component/parent-component';

@Component({
  selector: 'app-child-component',
  imports: [CommonModule],
  templateUrl: './child-component.html',
  styleUrl: './child-component.css',
})
export class ChildComponent {
  @Input() data: string = '';
  
  receiveDataFromParent(data: string) {
    this.data = data;
  }

  change:string = "This is data from child component";

  // datashare: DataBinding = new DataBinding();

  ngOnInit() {
    // console.log(this.datashare.getMsg());
  }
  ngOnChanges() {
    // console.log(this.datashare.getMsg());
  }
  ngDoCheck(){
    // console.log(this.datashare.getMsg());
  }
}
