import { Component, signal } from '@angular/core';
import { HostBox } from './host-box/host-box';
import { InnerText } from './inner-text/inner-text';
import { ThemedBadge } from './themed-badge/themed-badge';

@Component({
  imports: [HostBox, ThemedBadge, InnerText],
  selector: 'app-host-styling',
  styleUrl: './host-styling.css',
  templateUrl: './host-styling.html',
})
export class HostStyling {
  // Adds the class light to the demo box · the badge reacts with :host-context(.light)
  light = signal(false);

  toggleTheme() {
    this.light.update((light) => !light);
  }
}
