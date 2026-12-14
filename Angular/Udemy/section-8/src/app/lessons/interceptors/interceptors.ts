import { HttpClient, HttpContext, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Auth } from './auth';
import { SKIP_AUTH } from './auth-interceptor';

// What /api/echo sends back: the Authorization header the server received
interface Echo {
  authorization: string | null;
}

@Component({
  imports: [],
  selector: 'app-interceptors',
  styleUrl: './interceptors.css',
  templateUrl: './interceptors.html',
})
export class Interceptors {
  private http = inject(HttpClient);
  protected auth = inject(Auth);

  authorization = signal('');
  error = signal('');

  async request(skipAuth = false) {
    try {
      this.error.set('');
      this.authorization.set('');
      // HttpContext carries extra info for the interceptors; it is not sent to the server
      const context = new HttpContext().set(SKIP_AUTH, skipAuth);
      const echo = await firstValueFrom(this.http.get<Echo>('/api/echo', { context }));
      this.authorization.set(echo.authorization ?? 'No Authorization header');
    } catch (error) {
      const { status } = error as HttpErrorResponse;
      this.error.set(`Error ${status}`);
    }
  }
}
