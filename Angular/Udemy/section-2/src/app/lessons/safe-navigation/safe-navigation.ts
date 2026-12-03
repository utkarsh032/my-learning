import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-safe-navigation',
  styleUrl: './safe-navigation.css',
  templateUrl: './safe-navigation.html',
})
export class SafeNavigation {
  // ?. — when the value is null, shows nothing instead of an error
  title_1 = signal<{ text: string } | null>({ text: 'Definitive Angular' });

  toggleNull() {
    if (this.title_1()) {
      this.title_1.set(null);
      return;
    }
    this.title_1.set({ text: 'Definitive Angular' });
  }

  // ?? — when the value is null or undefined, shows the text on the right
  title_2: string | null = null;

  toggleNullish() {
    if (this.title_2) {
      this.title_2 = null;
      return;
    }
    this.title_2 = 'Definitive Angular';
  }

  // ! — tells TypeScript "this is never undefined". It does not check, so use it only when sure
  title_3 = signal<{ text: string } | undefined>({ text: 'Signals Deep Dive' });
}
