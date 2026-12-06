import { Component, computed, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-computed-signals',
  styleUrl: './computed-signals.css',
  templateUrl: './computed-signals.html',
})
export class ComputedSignals {
  a = signal(0);
  b = signal(0);

  // computed() — runs again only when a() or b() changes · it is read-only (no set)
  sum = computed(() => this.a() + this.b());

  incrementA() {
    this.a.update((value) => value + 1);
  }

  incrementB() {
    this.b.update((value) => value + 1);
  }
}
