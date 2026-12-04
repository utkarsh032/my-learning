import { Component } from '@angular/core';
import { ComponentStyling } from './lessons/component-styling/component-styling';
import { HostStyling } from './lessons/host-styling/host-styling';
import { GlobalStyles } from './lessons/global-styles/global-styles';

@Component({
  imports: [ComponentStyling, HostStyling, GlobalStyles],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly courseName = 'Definitive Angular (Signals Edition)';
  protected readonly section = 'Section 5';
  protected readonly sectionTitle = 'Component Styling and View Encapsulation';
}
