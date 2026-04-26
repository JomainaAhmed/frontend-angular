import { Component, signal } from '@angular/core';
import { Showdata } from "../core/showdata/showdata";
import { ProductFormData } from "../core/form-data/form-data";

@Component({
  selector: 'app-root',
  imports: [ProductFormData, Showdata],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('api-data');
}
