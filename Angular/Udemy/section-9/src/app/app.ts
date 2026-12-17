import { Component } from '@angular/core';
import { StatelessServices } from './lessons/stateless-services/stateless-services';
import { StatefulServices } from './lessons/stateful-services/stateful-services';

@Component({
  imports: [
    StatelessServices,
    StatefulServices,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly courseName = 'Definitive Angular (Signals Edition)';
  protected readonly section = 'Section 9';
  protected readonly sectionTitle = 'Angular Services';
}
