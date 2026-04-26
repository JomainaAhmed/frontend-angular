import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-video-component',
  standalone: true,
  template: `
    <div class="media-item">
      <video controls [src]="src" style="max-width: 100%; border-radius: 4px;"></video>
      <p>{{ description }}</p>
    </div>
  `,
  styles: [`.media-item { margin-bottom: 15px; }`]
})
export class VideoComponent {
  @Input() src: string = 'https://www.w3schools.com/html/mov_bbb.mp4';
  @Input() description: string = 'This is a projected video.';
}
