import { Component } from '@angular/core';
import { Interpolation } from './lessons/interpolation/interpolation';
import { AttributeVsProperty } from './lessons/attribute-vs-property/attribute-vs-property';
import { ClassBinding } from './lessons/class-binding/class-binding';
import { StyleBinding } from './lessons/style-binding/style-binding';
import { EventBinding } from './lessons/event-binding/event-binding';

@Component({
  imports: [
    Interpolation,
    AttributeVsProperty,
    ClassBinding,
    StyleBinding,
    EventBinding,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly courseName = 'Definitive Angular (Signals Edition)';
  protected readonly section = 'Section 2';
  protected readonly sectionTitle = 'Template Syntax Deep Dive';
}
