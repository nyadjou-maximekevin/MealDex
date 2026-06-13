import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HighlightCardDirective } from '../meals/directives/highlight-card.directive';
import { CopierDirective } from '../core/directives/copier.directive';

// Module regroupant les directives réutilisables par plusieurs features (Meals, Chefs…)
@NgModule({
  declarations: [
    HighlightCardDirective,
    CopierDirective,
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    HighlightCardDirective,
    CopierDirective,
  ]
})
export class SharedModule { }
