import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-first-signal',
  styleUrl: './first-signal.css',
  templateUrl: './first-signal.html',
})
export class FirstSignal {
   courseTitle = 'Definitive Angular (Signals Edition)';

  // A signal holds a value and tells Angular when it changes
    studentsEnrolled = signal(0);

    /*
    // constructor() — runs once when Angular creates the component
    constructor() {
    // setInterval() — repeats the code every 1000 ms (1 second)
    setInterval(() => {
      // enrol() adds one student each second; it returns nothing, so the log shows "undefined"
      console.log(`FirstSignal component created. ${this.enrol()}`);
    }, 1000);
  }
  */

  // update() — new value is based on the current value
  protected enrol() {
    this.studentsEnrolled.update((count) => count + 1);
  }

  // set() — replace the value directly
  protected reset() {
    this.studentsEnrolled.set(0);
  }
}
