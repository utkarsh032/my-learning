import { Component } from '@angular/core';
import { Interpolation } from './lessons/interpolation/interpolation';

@Component({
  imports: [
    Interpolation,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly courseName = 'Definitive Angular (Signals Edition)';
  protected readonly section = 'Section 2';
  protected readonly sectionTitle = 'Template Syntax Deep Dive';
}
