import { Component } from '@angular/core';
import { SignalInputs } from './lessons/signal-inputs/signal-inputs';
import { ComponentOutputs } from './lessons/component-outputs/component-outputs';

@Component({
  imports: [SignalInputs, ComponentOutputs],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly courseName = 'Definitive Angular (Signals Edition)';
  protected readonly section = 'Section 3';
  protected readonly sectionTitle = 'Components Deep Dive';
}
