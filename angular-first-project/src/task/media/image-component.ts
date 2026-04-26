import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-image-component',
  standalone: true,
  template: `
    <div class="media-item">
      <img [src]="src" alt="Projected Image" style="max-width: 100%; border-radius: 4px;">
      <p>{{ description }}</p>
    </div>
  `,
  styles: [`.media-item { margin-bottom: 15px; }`]
})
export class ImageComponent {
  @Input() src: string = 'https://picsum.photos/200/150';
  @Input() description: string = 'This is a projected image.';
}
