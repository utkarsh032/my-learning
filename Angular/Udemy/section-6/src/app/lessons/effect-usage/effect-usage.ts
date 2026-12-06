import { Component, effect, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-effect-usage',
  styleUrl: './effect-usage.css',
  templateUrl: './effect-usage.html',
})
export class EffectUsage {
  source = signal(0);
  doubled = signal(0);

  increment() {
    this.source.update((value) => value + 1);
  }

  constructor() {
    // An effect writing a signal: it works, but it is NOT the right tool here
    effect(() => {
      this.doubled.set(this.source() * 2);
    });
  }

  // Better: a value made from another signal should be a computed()
  // doubled = computed(() => this.source() * 2);
}
