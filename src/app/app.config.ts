import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { providePrimeNG } from 'primeng/config';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

import { routes } from '@app/app.routes';
import { AUTH_PROVIDERS } from './libs/auth/auth.providers';
import { authInterceptor } from './libs/auth/auth.interceptor';
import AuraBlue from '@app/prime-theme';

export const appConfig: ApplicationConfig = {
  providers: [
    ...AUTH_PROVIDERS,
    provideHttpClient(withInterceptors([authInterceptor])),
    providePrimeNG({
      theme: {
        preset: AuraBlue
      }
    }),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideTranslateService({
      defaultLanguage: 'en'
    }),
    provideTranslateHttpLoader({
      prefix: './i18n/',
      suffix: '.json'
    })
  ]
};
