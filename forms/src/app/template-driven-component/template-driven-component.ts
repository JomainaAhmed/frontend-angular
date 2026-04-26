import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-template-driven-component',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './template-driven-component.html',
  styleUrls: ['./template-driven-component.css']
})
export class TemplateDrivenComponent {

  handleForm(form: NgForm) {
    console.log(form.value);
  }

}