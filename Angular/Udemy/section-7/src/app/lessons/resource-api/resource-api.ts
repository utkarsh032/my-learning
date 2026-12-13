import { Component, resource, signal } from '@angular/core';

interface Course {
  id: number;
  title: string;
}

@Component({
  imports: [],
  selector: 'app-resource-api',
  styleUrl: './resource-api.css',
  templateUrl: './resource-api.html',
})
export class ResourceApi {
  id = signal(1);

  // resource() runs the loader again every time params change (id changes)
  course = resource({
    params: () => ({ id: this.id() }),
    loader: ({ params }) => this.loadCourse(params.id),
  });

  async loadCourse(id: number): Promise<Course> {
    // The course files live in public/api/courses (1.json, 2.json, 3.json)
    const response = await fetch(`/api/courses/${id}.json`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  }

  next() {
    this.id.update((id) => id + 1);
  }

  reload() {
    this.course.reload();
  }
}
