import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-greeting',
  styleUrl: './greeting.css',
  templateUrl: './greeting.html',
})
export class Greeting {
  // Comes from the parent · 'World' is used if the parent sends nothing
  name = input('World');
}
