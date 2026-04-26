import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-observable',
  standalone: true,
  templateUrl: './observable.html',
  styleUrl: './observable.css',
})
export class ObservableComponent {

  obs = new Observable((observer) => {
    observer.next(10);
    observer.next(20);
    observer.next(30);
  });

  data: number[] = [];

  handleObser() {
    this.obs.subscribe({
      next: (value) => {
        console.log(value);
      },
      error: (err) => {
        console.log(err);
      },
      complete: () => {
        console.log('Done');
      }
    });
  }
}