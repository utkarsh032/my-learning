import { Component, inject } from '@angular/core';
import { AuthService } from '../auth-service';

// Changes the state. It never talks to auth-status: the shared service connects them.
@Component({
  imports: [],
  selector: 'app-auth-controls',
  styleUrl: './auth-controls.css',
  templateUrl: './auth-controls.html',
})
export class AuthControls {
  auth = inject(AuthService);
}
