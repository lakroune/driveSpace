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
  @Input() departure = '';
  @Input() arrival = '';
  @Input() date = '';
  @Input() time = '';
  @Input() price: number | null = null;
  @Input() seatsRemaining: number | null = null;
  @Input() status = '';
  @Input() actionLabel = '';
}
