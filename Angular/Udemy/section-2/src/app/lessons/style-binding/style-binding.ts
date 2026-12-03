import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-style-binding',
  styleUrl: './style-binding.css',
  templateUrl: './style-binding.html',
})
export class StyleBinding {
  title = 'Definitive Angular (Signals Edition)';

  // [style.font-size.px] — sets the inline style font-size, adding "px" to the number
  fontSize = signal(20);

  applyStyle(size: number) {
    this.fontSize.set(size);
  }
}
