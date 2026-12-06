import { Component, signal } from '@angular/core';
import { ArrayCounter } from './array-counter/array-counter';
import { ObjectCounter } from './object-counter/object-counter';

@Component({
  imports: [ArrayCounter, ObjectCounter],
  selector: 'app-array-object-signals',
  styleUrl: './array-object-signals.css',
  templateUrl: './array-object-signals.html',
})
export class ArrayObjectSignals {
  // Array — [...items, new] makes a new array, so the signal sees a change
  items = signal<string[]>([]);

  add() {
    this.items.update((items) => [...items, `Item ${items.length + 1}`]);
  }

  // Object — count++ changes the same object, so the signal sees no change
  // and the child keeps showing the old number
  counter = signal({ count: 0 });

  increment() {
  //   this.counter.update((counter) => {
  //     counter.count++;
  //     return counter;
  //   });
  //   // Fix: return a new object
  //   // this.counter.update((counter) => ({ ...counter, count: counter.count + 1 }));
  // }

  this.counter.update((counter) => ({ ...counter, count: counter.count + 1 }))
  }

}
