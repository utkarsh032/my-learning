import { Component, inject } from '@angular/core';
import { CoursesService } from './courses-service';

@Component({
  imports: [],
  selector: 'app-stateless-services',
  styleUrl: './stateless-services.css',
  templateUrl: './stateless-services.html',
})
export class StatelessServices {
  coursesService = inject(CoursesService);

  // The data lives here in the component; the service only made the resource
  course = this.coursesService.courseResource(1);

  async save(title: string) {
    await this.coursesService.saveCourse(1, title);
    // Ask the server again, so the card shows the saved title
    this.course.reload();
  }
}
