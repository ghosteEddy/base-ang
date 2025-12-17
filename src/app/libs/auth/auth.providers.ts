import { Provider } from '@angular/core';
import { BaseAuthService } from './base-auth.service';
import { AuthService } from './example-auth.service';

// Map the concrete auth service to useExisting: concrete service 
export const AUTH_PROVIDERS: Provider[] = [
    {
        provide: BaseAuthService,
        useExisting: AuthService
    }
];