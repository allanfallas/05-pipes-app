import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ɵEmptyOutletComponent } from "@angular/router";

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  standalone: true
})
export class Card {

  title = input.required();
 }
