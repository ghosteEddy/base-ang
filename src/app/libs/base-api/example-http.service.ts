import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseApi } from './base-abstract-http.service';

@Injectable({
    providedIn: 'root'
})
export class ExampleHttpService extends BaseApi {

    constructor(http: HttpClient) {
        super(http);
    }

    healthcheck(): Observable<unknown> {
        return this.get<unknown>(this.url('/health'));
    }
}