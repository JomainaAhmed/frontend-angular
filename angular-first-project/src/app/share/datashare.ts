import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Datashare {
  getMsg(){
    return "Hello from datashare service";
  }

  dataService: string = "This is data from datashare service";
}
