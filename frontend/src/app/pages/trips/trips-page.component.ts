import { Component, inject, signal } from '@angular/core';
import { ButtonComponent } from '../../components/button/button.component';
import { TripCardComponent } from '../../components/card/trip-card.component';
import { InputComponent } from '../../components/input/input.component';
import { LinkComponent } from '../../components/link/link.component';
import { LoadingComponent } from '../../components/loading/loading.component';
import { Trip } from '../../models/trip';
import { TripsService } from '../../services/trips';

@Component({
  selector: 'app-trips-page',
  standalone: true,
  imports: [ButtonComponent, TripCardComponent, InputComponent, LinkComponent, LoadingComponent],
  templateUrl: './trips-page.component.html',
  styleUrl: './trips-page.component.css',
})
export class TripsPageComponent {
  private readonly tripsService = inject(TripsService);
  readonly trips = signal<Trip[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  constructor() {
    this.tripsService.getAll().subscribe({
      next: (trips) => {
        this.trips.set(trips);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Impossible de charger les trajets.');
        this.loading.set(false);
      },
    });
  }
}
