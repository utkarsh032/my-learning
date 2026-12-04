import { Component, inject } from '@angular/core';
import { CssVarNamespacer } from '@angular/platform-browser';

@Component({
  imports: [],
  selector: 'app-css-variables',
  styleUrl: './css-variables.css',
  templateUrl: './css-variables.html',
})
export class CssVariables {
  // Real names in the page after provideCssVarNamespacing() adds the prefix
  private namespacer = inject(CssVarNamespacer);
  accentName = this.namespacer.namespace('--accent');
  pinkName = this.namespacer.namespace('--pink');
}
