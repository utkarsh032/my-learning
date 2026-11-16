import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-first-signal',
  styleUrl: './first-signal.css',
  templateUrl: './first-signal.html',
})
export class FirstSignal {
  protected readonly courseTitle = 'Definitive Angular (Signals Edition)';

  // A signal holds a value and tells Angular when it changes
  protected readonly studentsEnrolled = signal(0);

  // update() — new value is based on the current value
  protected enrol() {
    this.studentsEnrolled.update((count) => count + 1);
  }

  // set() — replace the value directly
  protected reset() {
    this.studentsEnrolled.set(0);
  }
}
