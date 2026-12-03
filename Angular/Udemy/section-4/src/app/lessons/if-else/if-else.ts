import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-if-else',
  styleUrl: './if-else.css',
  templateUrl: './if-else.html',
})
export class IfElse {
  // plain if — the logo shows only while showLogo() is true
  showLogo = signal(true);

  toggleLogo() {
    this.showLogo.update((show) => !show);
  }

  // if, else if and else — only the first true block is shown
  count = signal(0);

  increment() {
    this.count.update((count) => count + 1);
  }

  reset() {
    this.count.set(0);
  }

  // as — saves value() in a local name (counter) · 0 is false, so else shows
  value = signal(0);

  incrementValue() {
    this.value.update((value) => value + 1);
  }

  resetValue() {
    this.value.set(0);
  }
}
