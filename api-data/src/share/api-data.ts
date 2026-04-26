import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class ApiData {
  http: HttpClient = inject(HttpClient);

  refresh$ = new Subject<void>();

  getData() {
    return this.http.get('https://api.escuelajs.co/api/v1/products');
  }

  postData(data: any) {
    return this.http.post('https://api.escuelajs.co/api/v1/products', data).pipe(
      tap(() => this.refresh$.next())
    );
  }

  deleteData(id: number | string) {
    return this.http.delete(`https://api.escuelajs.co/api/v1/products/${id}`).pipe(
      tap(() => this.refresh$.next())
    );
  }

  putData(id: number | string, data: any) {
    return this.http.put(`https://api.escuelajs.co/api/v1/products/${id}`, data).pipe(
      tap(() => this.refresh$.next())
    );
  }

  patchData(id: number | string, data: any) {
    // Note: Platzi Fake Store API uses PUT for both full and partial updates.
    return this.http.put(`https://api.escuelajs.co/api/v1/products/${id}`, data).pipe(
      tap(() => this.refresh$.next())
    );
  }
}
