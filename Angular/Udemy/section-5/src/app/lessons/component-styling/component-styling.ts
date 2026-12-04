import { Component } from '@angular/core';
import { ChildCard } from './child-card/child-card';

@Component({
  imports: [ChildCard],
  selector: 'app-component-styling',
  styleUrl: './component-styling.css',
  templateUrl: './component-styling.html',
})
export class ComponentStyling {}
