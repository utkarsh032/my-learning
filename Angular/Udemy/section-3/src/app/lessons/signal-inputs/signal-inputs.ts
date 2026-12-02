import { Component, signal } from '@angular/core';
import { DoubleNumber } from './double-number/double-number';
import { Greeting } from './greeting/greeting';
import { OnStatus } from './on-status/on-status';

@Component({
  imports: [Greeting, OnStatus, DoubleNumber],
  selector: 'app-signal-inputs',
  styleUrl: './signal-inputs.css',
  templateUrl: './signal-inputs.html',
})
export class SignalInputs {
  // Each signal is sent to a child · it changes only after Apply is clicked
  name = signal('World');

  applyBtn(name: string) {
    this.name.set(name);
  }

  // Boolean transform — the select gives text, the child makes it a boolean
  on = signal('true');

  applyOn(value: string) {
    this.on.set(value);
  }

  // Number transform — the box gives text, the child makes it a number
  num = signal('0');

  applyNum(value: string) {
    this.num.set(value);
  }
}
