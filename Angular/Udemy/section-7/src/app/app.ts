import { Component } from '@angular/core';
import { ResourceApi } from './lessons/resource-api/resource-api';

@Component({
  imports: [
    ResourceApi,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly courseName = 'Definitive Angular (Signals Edition)';
  protected readonly section = 'Section 7';
  protected readonly sectionTitle = 'Understanding resource() - Asynchronous Signals';
}
