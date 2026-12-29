import { Component, Input } from '@angular/core';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css',
})
export class TripCardComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() content = '';
  @Input() actionLabel = '';
}
