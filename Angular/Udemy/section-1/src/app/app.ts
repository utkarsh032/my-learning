import { Component } from '@angular/core';
import { CourseCard } from './lessons/course-card/course-card';
import { FirstSignal } from './lessons/first-signal/first-signal';

@Component({
  imports: [CourseCard, FirstSignal],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly courseName = 'Definitive Angular (Signals Edition)';
  protected readonly section = 'Section 1';
}
