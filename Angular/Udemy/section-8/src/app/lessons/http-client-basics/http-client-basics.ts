import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

interface Course {
  id: number;
  title: string;
}

@Component({
  imports: [],
  selector: 'app-http-client-basics',
  styleUrl: './http-client-basics.css',
  templateUrl: './http-client-basics.html',
})
export class HttpClientBasics {
  private http = inject(HttpClient);
  course = signal<Course | null>(null);
  error = signal('');

  async loadCourse(id: number) {
    try {
      this.error.set('');
      const course = await firstValueFrom(this.http.get<Course>(`/api/courses/${id}`));
      this.course.set(course);
    } catch (error) {
      const { status } = error as HttpErrorResponse;
      this.error.set(`Error ${status}`);
    }
  }

  async saveCourse(id:number, title: string) {
    try {
      this.error.set('');
      const course = await firstValueFrom(this.http.put<Course>(`/api/courses/${id}`, { title }));
      this.course.set(course);
    } catch (error) {
      const { status } = error as HttpErrorResponse;
      this.error.set(`Error ${status}`);
    }
  }
}
