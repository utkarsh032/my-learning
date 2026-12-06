import { Component, effect, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-effect-cleanup',
  styleUrl: './effect-cleanup.css',
  templateUrl: './effect-cleanup.html',
})
export class EffectCleanup {
  seconds = signal(0);
  running = signal(false);

  constructor() {
    effect((onCleanup) => {
      if (!this.running()) {
        return;
      }

      // Start a timer while running is true
      const id = setInterval(() => {
        this.seconds.update((value) => value + 1);
      }, 1000);

      // onCleanup runs before the effect runs again (running changed)
      // and when the component is destroyed -> the timer is stopped
      onCleanup(() => clearInterval(id));
    });
  }

  start() {
    this.running.set(true);
  }

  stop() {
    this.running.set(false);
  }
}
