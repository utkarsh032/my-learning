import { Component, signal } from '@angular/core';
import { ChildModelInput } from './child-model-input/child-model-input';

@Component({
  imports: [ChildModelInput],
  selector: 'app-model-inputs',
  styleUrl: './model-inputs.css',
  templateUrl: './model-inputs.html',
})
export class ModelInputs {
  // Shared with the child through [(count)] · both sides stay the same
  count = signal(0);

  addTen() {
    this.count.update((count) => count + 10);
  }
}
