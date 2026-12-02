import { Component, model } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-child-model-input',
  styleUrl: './child-model-input.css',
  templateUrl: './child-model-input.html',
})
export class ChildModelInput {
  // model() — the child can read and change it · changes go back to the parent
  count = model(0);

  addOne() {
    this.count.update((count) => count + 1);
  }
}
