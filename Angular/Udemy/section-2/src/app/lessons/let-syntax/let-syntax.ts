import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-let-syntax',
  styleUrl: './let-syntax.css',
  templateUrl: './let-syntax.html',
})
export class LetSyntax {
  count = signal(1);

  increment() {
    this.count.set(this.count() + 1);
  }
}
