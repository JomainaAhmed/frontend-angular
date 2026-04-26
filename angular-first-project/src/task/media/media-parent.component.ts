import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaChildComponent } from './media-child.component';
import { ImageComponent } from './image-component';
import { AudioComponent } from './audio-component';
import { VideoComponent } from './video-component';

@Component({
  selector: 'app-media-parent',
  standalone: true,
  imports: [CommonModule, MediaChildComponent, ImageComponent, AudioComponent, VideoComponent],
  template: `
    <div class="media-parent">
      <h3>Content Projection Task</h3>
      <app-media-child>
        <app-image-component description="Custom Image Description"></app-image-component>
        <app-audio-component description="Custom Audio Description"></app-audio-component>
        <app-video-component description="Custom Video Description"></app-video-component>
      </app-media-child>
    </div>
  `,
  styles: [`
    .media-parent {
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 8px;
      background: #fff;
    }
  `]
})
export class MediaParentComponent {}
