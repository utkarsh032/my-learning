import { Component, computed, signal, untracked } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-untracked-api',
  styleUrl: './untracked-api.css',
  templateUrl: './untracked-api.html',
})
export class UntrackedApi {
  a = signal(0);
  b = signal(0);

  // a() is tracked: changing a re-runs the computed
  // b() is read inside untracked(): changing b alone does NOT re-run it,
  // the new b only shows up the next time a changes
  sum = computed(() => this.a() + untracked(() => this.b()));

  incrementA() {
    this.a.update((value) => value + 1);
  }

  incrementB() {
    this.b.update((value) => value + 1);
  }
}
