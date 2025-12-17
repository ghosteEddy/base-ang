import { Component, inject, signal } from '@angular/core';
import { MockHttpService } from '@libs/services/mock-http.service';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';
import { Button } from "primeng/button";
import { ExampleHttpService } from '@app/libs/services/example-http.service';
import { NotificationService } from '@app/libs/services/notification/notification.service';

@Component({
  selector: 'app-demo',
  templateUrl: './demo.html',
  styleUrl: './demo.css',
  imports: [ConfirmDialogModule, Button],
  providers: [ConfirmationService]
})
export class Demo {
  exampleService = inject(ExampleHttpService)
  confirmService = inject(ConfirmationService)
  notificationService = inject(NotificationService)
  mockService = inject(MockHttpService)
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

  healthCheck() {
    console.log('Health Checking')
    this.exampleService.healthcheck().subscribe({
      next: (res) => {
        console.log('Done with status: ', res)
      }
    })
  }

  testSpinner() {
    console.log('Spinner')
    this.notificationService.showLoading()
    this.mockService.mockWithDelay({},1500).subscribe({
      next: (res) => {
        console.log('Done with status: ', res)
        this.notificationService.hideLoading()
      }
    })
  }
}
