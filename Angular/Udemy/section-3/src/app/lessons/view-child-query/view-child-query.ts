import { Component, ElementRef, signal, viewChild, viewChildren } from '@angular/core';
import { Hello } from './hello/hello';

@Component({
  imports: [Hello],
  selector: 'app-view-child-query',
  styleUrl: './view-child-query.css',
  templateUrl: './view-child-query.html',
})
export class ViewChildQuery {
  // viewChild() — finds one thing in this template: by #name or by component class
  input = viewChild.required<ElementRef<HTMLInputElement>>('input');
  hello = viewChild.required(Hello);

  // Copies the text box into the Hello child
  query() {
    this.hello().text.set(this.input().nativeElement.value);
  }

  // viewChildren() — finds every element marked #child
  children = viewChildren<ElementRef<HTMLElement>>('child');
  count = signal(0);

  readChildren() {
    this.count.set(this.children().length);
  }
}
