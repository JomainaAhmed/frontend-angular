import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-audio-component',
  standalone: true,
  template: `
    <div class="media-item">
      <audio controls [src]="src"></audio>
      <p>{{ description }}</p>
    </div>
  `,
  styles: [`.media-item { margin-bottom: 15px; }`]
})
export class AudioComponent {
  @Input() src: string = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3';
  @Input() description: string = 'This is a projected audio track.';
}
