import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-object-counter',
  styleUrl: './object-counter.css',
  templateUrl: './object-counter.html',
})
export class ObjectCounter {
  // Gets the object from the parent · redraws only when it gets a new object
  counter = input({ count: 0 });
}
