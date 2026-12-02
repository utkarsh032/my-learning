import { booleanAttribute, Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-on-status',
  styleUrl: './on-status.css',
  templateUrl: './on-status.html',
})
export class OnStatus {
  // Changes the text 'true' / 'false' into a real boolean
  on = input(false, { transform: booleanAttribute });
}
