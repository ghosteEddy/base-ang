import { Component, inject, signal } from '@angular/core';
import { MockHttpService } from '@shared/services/mock-http.service';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-demo',
  templateUrl: './demo.html',
  styleUrl: './demo.css',
  imports: [ConfirmDialogModule],
  providers: [ConfirmationService]
})
export class Demo {
  confirmService = inject(ConfirmationService)
  service = new MockHttpService()
  counter = 0
  signalCounter = signal(0)

  onTestClick(event: Event) {
    console.log('event', event)
    this.confirmService.confirm({
      target: event.target as EventTarget,
      header: 'Confirmation',
      message: 'Are you sure that you want to proceed?',

      accept: (x: string) => { console.log(x, '213') }
    })
    this.service.mockWithDelay<{}>({}, 2000).subscribe(() => { this.counter = this.counter + 1; this.signalCounter.update(v => v + 1); })
  }
}
