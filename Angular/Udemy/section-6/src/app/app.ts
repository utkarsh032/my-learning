import { Component } from '@angular/core';
import { ArrayObjectSignals } from './lessons/array-object-signals/array-object-signals';
import { ComputedSignals } from './lessons/computed-signals/computed-signals';
import { LinkedSignal } from './lessons/linked-signal/linked-signal';
import { Effects } from './lessons/effects/effects';
import { EffectUsage } from './lessons/effect-usage/effect-usage';

@Component({
  imports: [
    ArrayObjectSignals,
    ComputedSignals,
    LinkedSignal,
    Effects,
    EffectUsage,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly courseName = 'Definitive Angular (Signals Edition)';
  protected readonly section = 'Section 6';
  protected readonly sectionTitle = 'Signals Deep Dive';
}
