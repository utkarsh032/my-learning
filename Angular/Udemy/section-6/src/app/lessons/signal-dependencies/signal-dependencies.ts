import { Component, computed, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-signal-dependencies',
  styleUrl: './signal-dependencies.css',
  templateUrl: './signal-dependencies.html',
})
export class SignalDependencies {
  enabled = signal(true);
  count = signal(0);

  // computed() only tracks the signals it read on its last run:
  // enabled = true  -> reads enabled() and count() -> both are dependencies
  // enabled = false -> reads only enabled()        -> count() changes are ignored
  value = computed(() => {
    if (this.enabled()) {
      return this.count();
    } else {
      return 0;
    }
  });

  increment() {
    this.count.update((curr) => curr + 1);
  }

  toggle() {
    this.enabled.update((curr) => !curr);
  }
}
