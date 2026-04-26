import { Component, inject, signal, DestroyRef } from '@angular/core';
import { ApiData } from '../../share/api-data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-showdata',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './showdata.html',
  styleUrl: './showdata.css',
})
export class Showdata {

  apidata = inject(ApiData);

  getData = signal<any[]>([]);

  ngOnInit() {
    this.getDataService();
    this.apidata.refresh$.subscribe(() => this.getDataService());
  }

  getDataService() {
    this.apidata.getData().subscribe({
      next: (ele: any) => {
        this.getData.set(ele);
      }
    });
  }

  postData() {
    const userData = {
      title: `Product ${new Date().getTime()}`,
      price: 1000,
      description: "Sample product description",
      categoryId: 4,
      images: ["https://placehold.co/600x400"]
    };

    this.apidata.postData(userData).subscribe({
      next: (ele: any) => {
        console.log('Post successful:', ele);
      },
      error: (err) => console.error('Post failed:', err)
    });
  }

  deleteData(id: number) {
    this.apidata.deleteData(id).subscribe({
      next: (res) => {
        console.log('Delete successful:', res);
      },
      error: (err) => console.error('Delete failed:', err)
    });
  }

  putData(id: number) {
    const updatedData = {
      title: "Updated Product (PUT)",
      price: 2000,
      description: "Updated product description",
      categoryId: 4,
      images: ["https://placehold.co/600x400"]
    };

    this.apidata.putData(id, updatedData).subscribe({
      next: (res: any) => {
        console.log('Put successful:', res);
      },
      error: (err) => console.error('Put failed:', err)
    });
  }

  patchData(id: number) {
    const patchData = {
      title: "Patched Product (PATCH)",
      price: 1500,
      description: "Patched product description",
      categoryId: 1,
      images: ["https://placehold.co/600x400"]
    };

    this.apidata.patchData(id, patchData).subscribe({
      next: (res: any) => {
        console.log('Patch successful:', res);
      },
      error: (err) => console.error('Patch failed:', err)
    });
  }
}