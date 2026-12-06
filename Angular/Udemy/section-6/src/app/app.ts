import { Component } from '@angular/core';
import { ArrayObjectSignals } from './lessons/array-object-signals/array-object-signals';
import { ComputedSignals } from './lessons/computed-signals/computed-signals';
import { LinkedSignal } from './lessons/linked-signal/linked-signal';
import { Effects } from './lessons/effects/effects';
import { EffectUsage } from './lessons/effect-usage/effect-usage';
import { SignalDependencies } from './lessons/signal-dependencies/signal-dependencies';
import { UntrackedApi } from './lessons/untracked-api/untracked-api';
import { EffectCleanup } from './lessons/effect-cleanup/effect-cleanup';

@Component({
  imports: [
    ArrayObjectSignals,
    ComputedSignals,
    LinkedSignal,
    Effects,
    EffectUsage,
    SignalDependencies,
    UntrackedApi,
    EffectCleanup,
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
