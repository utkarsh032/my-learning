import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-switch-case',
  styleUrl: './switch-case.css',
  templateUrl: './switch-case.html',
})
export class SwitchCase {
  // switch — shows the case that matches status() · default when none match
  status = signal('idle');
}
