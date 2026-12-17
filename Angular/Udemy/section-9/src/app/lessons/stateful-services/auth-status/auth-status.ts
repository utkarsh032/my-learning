import { Component, inject } from '@angular/core';
import { AuthService } from '../auth-service';

// Only reads the state
@Component({
  imports: [],
  selector: 'app-auth-status',
  styleUrl: './auth-status.css',
  templateUrl: './auth-status.html',
})
export class AuthStatus {
  auth = inject(AuthService);
}
