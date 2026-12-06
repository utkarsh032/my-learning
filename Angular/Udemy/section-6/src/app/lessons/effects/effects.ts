import { Component, effect, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-effects',
  styleUrl: './effects.css',
  templateUrl: './effects.html',
})
export class Effects {
  count = signal(0);

  increment() {
    this.count.set(this.count() + 1);
  }

  constructor() {
    // effect() — runs once at the start, then again every time count() changes
    effect(() => {
      console.log(`Count: ${this.count()}`);
    });
  }
}
