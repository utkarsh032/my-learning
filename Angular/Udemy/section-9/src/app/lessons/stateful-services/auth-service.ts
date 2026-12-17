import { Service, signal } from '@angular/core';

// Stateful: the service holds data (loggedIn), and every component that injects it
// gets the same instance, so they all see the same value.
@Service()
export class AuthService {
  // Only the service can change the state...
  private loggedInSignal = signal(false);

  // ...components get a read-only copy
  readonly loggedIn = this.loggedInSignal.asReadonly();

  login() {
    this.loggedInSignal.set(true);
  }

  logout() {
    this.loggedInSignal.set(false);
  }
}
