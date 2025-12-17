// Version 0.1.0

import { HttpClient } from '@angular/common/http';
import { environment } from '@app/environments/environment';
import { Observable, map } from 'rxjs';

export abstract class BaseApi {
    protected readonly baseUrl = environment.apiBaseUrl;
    protected constructor(protected http: HttpClient) { }

    protected url(path: string): string {
        return `${this.baseUrl}${path}`;
    }

    protected get<T>(url: string): Observable<T> {
        return this.http.get<unknown>(url).pipe(
            map(data => this.validate<T>(data))
        );
    }

    protected post<T>(url: string, body: unknown): Observable<T> {
        return this.http.post<unknown>(url, body).pipe(
            map(data => this.validate<T>(data))
        );
    }

    /** override per service if needed */
    protected validate<T>(data: unknown): T {
        // default = trust backend
        return data as T;
    }
}
