import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-attribute-vs-property',
  styleUrl: './attribute-vs-property.css',
  templateUrl: './attribute-vs-property.html',
})
export class AttributeVsProperty {
  // [disabled] — property binding: sets the DOM property button.disabled
  disabled = signal(false);

  // [attr.role] — attribute binding: sets the HTML attribute role="..."
  role = signal('button');

  toggleDisabled() {
    this.disabled.set(!this.disabled());
  }

  toggleRole() {
    this.role.update((role) => (role === 'button' ? 'switch' : 'button'));
  }
}
