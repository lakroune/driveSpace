import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css',
})
export class TripCardComponent {
  @Input() title = '';
  @Input() subtitle: string | null = '';
  @Input() content = '';
  @Input() departure = '';
  @Input() arrival = '';
  @Input() date: string | null = '';
  @Input() time: string | null = '';
  @Input() price: number | null = null;
  @Input() seatsRemaining: number | null = null;
  @Input() status = '';
  @Input() actionLabel = '';
  @Input() detailsRoute: string | (string | number)[] = '/';
}
