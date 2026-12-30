import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TripCardComponent } from '../../components/card/trip-card.component';
import { LoadingComponent } from '../../components/loading/loading.component';
import { Trip } from '../../models/trip';
import { TripsService } from '../../services/trips';

@Component({
  selector: 'app-trips-page',
  standalone: true,
  imports: [DatePipe, TripCardComponent, LoadingComponent],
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
