import { Component } from '@angular/core';

@Component({
  selector: 'app-media-child',
  standalone: true,
  template: `
    <div class="media-container">
      <h4>Media Gallery (Projected)</h4>
      <div class="content-wrapper">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .media-container {
      border: 2px dashed #aaa;
      padding: 15px;
      border-radius: 8px;
      background: #fafafa;
    }
    .content-wrapper {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
  `]
})
export class MediaChildComponent {}
