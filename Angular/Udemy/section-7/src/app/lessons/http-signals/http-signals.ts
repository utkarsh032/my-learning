import { httpResource } from '@angular/common/http';
import { Component, signal } from '@angular/core';

interface Course {
  id: number;
  title: string;
}

@Component({
  imports: [],
  selector: 'app-http-signals',
  styleUrl: './http-signals.css',
  templateUrl: './http-signals.html',
})
export class HttpSignals {
  id = signal(1);

  // httpResource() = resource() + HttpClient: no fetch, no loader, no response.json()
  // The function reads id(), so a new id makes a new request
  // It can return just the URL, or a request object (url, method, headers, params, body)
  course = httpResource<Course>(() => ({
    url: `/api/courses/${this.id()}.json`,
    method: 'GET',
  }));

  next() {
    this.id.update((id) => id + 1);
  }

  reload() {
    this.course.reload();
  }
}
