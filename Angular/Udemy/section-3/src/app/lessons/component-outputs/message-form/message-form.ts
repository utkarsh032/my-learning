import { Component, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-message-form',
  styleUrl: './message-form.css',
  templateUrl: './message-form.html',
})
export class MessageForm {
  // Sends the message to the parent
  sent = output<string>();

  send(message: string) {
    this.sent.emit(message);
  }
}
