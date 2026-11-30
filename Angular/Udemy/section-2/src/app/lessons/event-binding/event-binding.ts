import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-event-binding',
  styleUrl: './event-binding.css',
  templateUrl: './event-binding.html',
})
export class EventBinding {
  // (click)
  count = signal(0);

  clickme() {
    this.count.set(this.count() + 1);
  }

  // (mouseenter) and (mouseleave)
  hoverState = signal('Outside');

  onMouseEnter() {
    this.hoverState.set('Inside');
  }

  onMouseLeave() {
    this.hoverState.set('Outside');
  }

  // (change) — $event.target is the <select>, its value is the chosen option
  selectedOption = signal('Beginner');

  onLevelChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.selectedOption.set(select.value);
  }

  // (keyup) — $event is a KeyboardEvent, event.key is the key pressed
  lastKey = signal('');

  onKeyUp(event: KeyboardEvent) {
    this.lastKey.set(event.key);
  }

  // (keyup.enter) — runs only when Enter is pressed
  // Angular types $event here as a plain Event, not KeyboardEvent
  submitted = signal('');

  onEnter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.submitted.set(input.value);
  }

  // (keyup.shift.enter) — runs only when Shift and Enter are pressed together
  shiftSubmitted = signal('');

  onShiftEnter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.shiftSubmitted.set(input.value);
  }

  // (window:resize) — listens on the browser window, not on the element it is written on
  width = signal(window.innerWidth);

  onResize() {
    this.width.set(window.innerWidth);
  }

  // (document:click) — counts clicks anywhere on the page
  pageClicks = signal(0);

  onPageClick() {
    this.pageClicks.update((count) => count + 1);
  }
}
