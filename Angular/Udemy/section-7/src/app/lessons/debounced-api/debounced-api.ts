import { httpResource } from '@angular/common/http';
import { Component, computed, debounced, signal } from '@angular/core';

interface Course {
  id: number;
  title: string;
}

@Component({
  imports: [],
  selector: 'app-debounced-api',
  styleUrl: './debounced-api.css',
  templateUrl: './debounced-api.html',
})
export class DebouncedApi {
  // Changes on every key press
  query = signal('');

  // debounced() returns a resource: it waits 500 ms after the last key press,
  // then takes the new query (status is "loading" while it waits)
  debouncedQuery = debounced(this.query, 500);

  // Reads the debounced value, so it sends ONE request when typing stops,
  // not one request per key press
  courses = httpResource<Course[]>(
    () => ({
      url: '/api/courses.json',
      params: { query: this.debouncedQuery.value() },
    }),
    { defaultValue: [] },
  );

  // Our JSON file cannot search, so we filter here (a real backend would do this)
  results = computed(() => {
    const query = this.debouncedQuery.value().trim().toLowerCase();
    return this.courses.value().filter((course) => course.title.toLowerCase().includes(query));
  });

  setQuery(value: string) {
    this.query.set(value);
  }
}
