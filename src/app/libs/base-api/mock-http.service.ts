//Version : 0.1.0
import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MockHttpService {
  mock<T>(body?: unknown): Observable<T> {
    return of({} as T)
  }
  mockWithDelay<T>(body?: unknown, delayMs: number = 0): Observable<T> {
    return of({} as T).pipe(delay(delayMs))
  }
}
