import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TemplateDriven } from './template-driven/template-driven';
import { TemplateDrivenComponent } from './template-driven-component/template-driven-component';
import { ReactiveForms } from './reactive-forms/reactive-forms';
import { FormComponent } from './form-component/form-component';

@Component({
  selector: 'app-root',
  imports: [FormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('forms');
}
