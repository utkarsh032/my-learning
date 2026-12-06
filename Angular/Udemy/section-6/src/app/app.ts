import { Component } from '@angular/core';
import { ArrayObjectSignals } from './lessons/array-object-signals/array-object-signals';

@Component({
  imports: [
    ArrayObjectSignals,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly courseName = 'Definitive Angular (Signals Edition)';
  protected readonly section = 'Section 6';
  protected readonly sectionTitle = 'Signals Deep Dive';
}
