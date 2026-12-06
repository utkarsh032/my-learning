import { Component, linkedSignal, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-linked-signal',
  styleUrl: './linked-signal.css',
  templateUrl: './linked-signal.html',
})
export class LinkedSignal {
  title = signal('Hello World');

  // linkedSignal() — like computed(), but you can also set() it
  // When title changes, slug is worked out again and your own edit is replaced
  slug = linkedSignal(() => this.slugify(this.title()));

  setTitle(value: string) {
    this.title.set(value);
  }

  setSlug(value: string) {
    this.slug.set(value);
  }

  // "Hello World!" → "hello-world"
  slugify(title: string) {
    return title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
}
