import { HttpContextToken, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from './auth';

// Set SKIP_AUTH to true on a request to send it without the Authorization header.
// The function gives the default value: false, so normal requests get the header.
export const SKIP_AUTH = new HttpContextToken<boolean>(() => false);

// A functional interceptor runs for every HttpClient request (registered in app.config.ts).
// next(req) passes the request on to the next interceptor, then to the server.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(Auth).token();
  if (!token || req.context.get(SKIP_AUTH)) {
    return next(req);
  }

  // Requests can't be changed, so clone() makes a copy with the extra header
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
