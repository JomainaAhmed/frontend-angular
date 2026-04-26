import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApiData } from '../../share/api-data';

@Component({
  selector: 'app-form-data',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './form-data.html',
  styleUrl: './form-data.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductFormData {
  formdataservice: ApiData = inject(ApiData);

  form = new FormGroup({
    id: new FormControl<number | null>(null),
    title: new FormControl(''),
    price: new FormControl(0),
    description: new FormControl(''),
    categoryId: new FormControl(1),
    images: new FormControl('https://placehold.co/600x400'),
  });

  getPayload() {
    const values = this.form.getRawValue();
    return {
      title: values.title,
      price: Number(values.price),
      description: values.description,
      categoryId: Number(values.categoryId),
      images: [values.images],
    };
  }

  statusMessage = signal<string | null>(null);

  handlePost() {
    const payload = this.getPayload();
    this.statusMessage.set('Posting...');
    this.formdataservice.postData(payload).subscribe({
      next: (ele) => {
        this.statusMessage.set('SUCCESS: Product created!');
        this.form.reset();
      },
      error: (err) => {
        this.statusMessage.set('ERROR: Post failed. Check uniqueness.');
      }
    });
    return false;
  }

  handlePut() {
    const id = this.form.getRawValue().id;
    if (!id) {
      this.statusMessage.set('ERROR: ID required for PUT');
      return false;
    }
    
    const payload = this.getPayload();
    this.statusMessage.set('Updating...');
    this.formdataservice.putData(id, payload).subscribe({
      next: (ele) => {
        this.statusMessage.set('SUCCESS: Updated!');
        this.form.reset();
      },
      error: (err) => {
        this.statusMessage.set('ERROR: Update failed.');
      }
    });
    return false;
  }

  handlePatch() {
    const id = this.form.getRawValue().id;
    if (!id) {
      this.statusMessage.set('ERROR: ID required for PATCH');
      return false;
    }

    const payload = this.getPayload();
    this.statusMessage.set('Patching...');
    this.formdataservice.patchData(id, payload).subscribe({
      next: (ele) => {
        this.statusMessage.set('SUCCESS: Patched!');
        this.form.reset();
      },
      error: (err) => {
        this.statusMessage.set('ERROR: Patch failed.');
      }
    });
    return false;
  }

  handleDelete(event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    const idValue = this.form.getRawValue().id;
    const id = idValue ? Number(idValue) : null;

    if (!id) {
      this.statusMessage.set('ERROR: Please enter a valid ID');
      return false;
    }

    this.statusMessage.set(`Deleting product #${id}...`);
    this.formdataservice.deleteData(id).subscribe({
      next: (res) => {
        this.statusMessage.set(`SUCCESS: Product #${id} deleted!`);
        this.form.reset();
      },
      error: (err) => {
        this.statusMessage.set('ERROR: Delete failed. Does ID exist?');
      }
    });
    return false;
  }
}
