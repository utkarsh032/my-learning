import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-template-references',
  styleUrl: './template-references.css',
  templateUrl: './template-references.html',
})
export class TemplateReferences {
  savedText = signal('');

  saveText(text: string) {
    this.savedText.set(text);
  }
}
