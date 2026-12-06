import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-array-counter',
  styleUrl: './array-counter.css',
  templateUrl: './array-counter.html',
})
export class ArrayCounter {
  // Gets the array from the parent · redraws only when it gets a new array
  items = input<string[]>([]);
}
