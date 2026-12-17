import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export interface Course {
  id: number;
  title: string;
}

// Stateless: the service keeps no data of its own, only methods that talk to the server.
// @Service() is Angular 22's version of @Injectable({ providedIn: 'root' }): one shared instance.
@Service()
export class CoursesService {
  private http = inject(HttpClient);

  // Makes a new httpResource for whoever calls it.
  // httpResource() needs an injection context, so call this from a field initializer
  // (like course = this.coursesService.courseResource(1)). The resource then belongs
  // to that component and is destroyed with it.
  courseResource(id: number) {
    return httpResource<Course>(() => `/api/courses/${id}`);
  }

  // PUT returns an Observable; firstValueFrom() turns it into a Promise you can await
  saveCourse(id: number, title: string) {
    return firstValueFrom(this.http.put<Course>(`/api/courses/${id}`, { title }));
  }
}
