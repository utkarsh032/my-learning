import { Injectable, signal } from '@angular/core';

// Keeps the login token. A real app gets the token from a login request; here we fake one.
@Injectable({ providedIn: 'root' })
export class Auth {
  readonly token = signal<string | null>(null);

  login() {
    this.token.set('demo-token-123');
  }

  logout() {
    this.token.set(null);
  }
}
