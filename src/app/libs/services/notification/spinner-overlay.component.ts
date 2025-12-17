import { Component } from '@angular/core';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

@Component({
    selector: 'app-spinner-overlay',
    standalone: true,
    imports: [ProgressSpinnerModule],
    template: `
    <div class="spinner-overlay">
      <div class="spinner-container">
        <div class="spinner">
        <p-progress-spinner ariaLabel="loading" />
        </div>
      </div>
    </div>
  `
})
export class SpinnerOverlayComponent { }
