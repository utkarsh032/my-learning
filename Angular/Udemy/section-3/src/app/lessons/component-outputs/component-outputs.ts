import { Component, signal } from '@angular/core';
import { MessageForm } from './message-form/message-form';

@Component({
  imports: [MessageForm],
  selector: 'app-component-outputs',
  styleUrl: './component-outputs.css',
  templateUrl: './component-outputs.html',
})
export class ComponentOutputs {
  // Saves the message sent by the child
  message = signal('');
}
