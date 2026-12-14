import { provideHttpClient, withXhr } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // HttpClient uses fetch by default, and fetch cannot report upload progress.
    // withXhr() switches to XMLHttpRequest so the file upload lesson gets progress events.
    provideHttpClient(withXhr()),
  ]
};
