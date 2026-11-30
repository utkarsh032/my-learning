import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-class-binding',
  styleUrl: './class-binding.css',
  templateUrl: './class-binding.html',
})
export class ClassBinding {
  // [class.highlighted] — adds the class when true, removes it when false
  highlighted = signal(false);

  toggleClass() {
    this.highlighted.set(!this.highlighted());
  }
}
