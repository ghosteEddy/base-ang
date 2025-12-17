import { Component } from '@angular/core';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

@Component({
    selector: 'app-spinner-overlay',
    standalone: true,
    imports: [ProgressSpinnerModule],
    styleUrl: './spinner-overlay.component.css',
    template: `
    <div class="spinner-overlay">
      <div class="spinner-container">
        <p-progress-spinner ariaLabel="loading" />
      </div>
    </div>
  `
})
export class SpinnerOverlayComponent { }
