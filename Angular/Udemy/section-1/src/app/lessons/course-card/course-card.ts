import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-course-card',
  styleUrl: './course-card.css',
  templateUrl: './course-card.html',
})
export class CourseCard {
  protected readonly image = 'angular-logo.svg';
  protected readonly level = 'Beginner';
  protected readonly title = 'Definitive Angular (Signals Edition)';
  protected readonly description =
    'Our flagship course. The definitive guide to modern signal-based Angular. From fundamentals to advanced.';
}
