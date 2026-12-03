import { Component } from '@angular/core';
import { SignalInputs } from './lessons/signal-inputs/signal-inputs';
import { ComponentOutputs } from './lessons/component-outputs/component-outputs';
import { ModelInputs } from './lessons/model-inputs/model-inputs';
import { ViewChildQuery } from './lessons/view-child-query/view-child-query';

@Component({
  imports: [SignalInputs, ComponentOutputs, ModelInputs, ViewChildQuery],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly courseName = 'Definitive Angular (Signals Edition)';
  protected readonly section = 'Section 3';
  protected readonly sectionTitle = 'Components Deep Dive';
}
