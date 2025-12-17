import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseAuthService, TokenPair } from './base-auth.service';

@Injectable({ providedIn: 'root' })
export class AuthService extends BaseAuthService {
    constructor(private http: HttpClient) {
        super();
        this.initFromStorage();
    }

    protected loginRequest(credentials: unknown): Observable<TokenPair> {
        return this.http.post<TokenPair>('/api/v1/auth/login/', credentials);
    }

    protected refreshRequest(refreshToken: string): Observable<TokenPair> {
        return this.http.post<TokenPair>(
            '/api/v1/auth/token/refresh/',
            { refresh: refreshToken }
        );
    }
}
