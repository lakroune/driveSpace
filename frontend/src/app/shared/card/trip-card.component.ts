import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css',
})
export class TripCardComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() content = '';
  @Input() actionLabel = '';
}
