import { Component } from '@angular/core';
import { IfElse } from './lessons/if-else/if-else';
import { SwitchCase } from './lessons/switch-case/switch-case';
import { ForLoop } from './lessons/for-loop/for-loop';

@Component({
  imports: [IfElse, SwitchCase, ForLoop],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly courseName = 'Definitive Angular (Signals Edition)';
  protected readonly section = 'Section 4';
  protected readonly sectionTitle = 'Built-In Control Flow';
}
