import { Component, input, numberAttribute } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-double-number',
  styleUrl: './double-number.css',
  templateUrl: './double-number.html',
})
export class DoubleNumber {
  // Changes text into a number · an empty box becomes 0 (not NaN)
  num = input(0, { transform: (value: unknown) => numberAttribute(value, 0) });
}
