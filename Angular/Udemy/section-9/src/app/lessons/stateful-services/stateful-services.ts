import { Component } from '@angular/core';
import { AuthControls } from './auth-controls/auth-controls';
import { AuthStatus } from './auth-status/auth-status';

@Component({
  imports: [AuthStatus, AuthControls],
  selector: 'app-stateful-services',
  styleUrl: './stateful-services.css',
  templateUrl: './stateful-services.html',
})
export class StatefulServices {}
