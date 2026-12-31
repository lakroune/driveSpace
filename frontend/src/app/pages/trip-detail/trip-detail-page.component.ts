import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { LoadingComponent } from '../../components/loading/loading.component';
import { Trip } from '../../models/trip';
import { TripsService } from '../../services/trips';

@Component({
  selector: 'app-trip-detail-page',
  standalone: true,
  imports: [DatePipe, LoadingComponent],
  templateUrl: './trip-detail-page.component.html',
  styleUrl: './trip-detail-page.component.css',
}) 
export class TripDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly tripsService = inject(TripsService);

  readonly tripId = this.route.snapshot.paramMap.get('id') ?? '';
  readonly trip = signal<Trip | null>(null);
  readonly pickupId = signal<number | null>(null);
  readonly dropoffId = signal<number | null>(null);
  readonly seats = signal(1);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly segmentPrice = computed(() => {
    const currentTrip = this.trip();
    const pickup = currentTrip?.stopPoints.find((stop) => stop.id === this.pickupId());
    const dropoff = currentTrip?.stopPoints.find((stop) => stop.id === this.dropoffId());


    
    if (!pickup || !dropoff || pickup.stopOrder >= dropoff.stopOrder) {
      return 0;
    }

    return (dropoff.priceFromDeparture - pickup.priceFromDeparture) * this.seats();
  });

  constructor() {
    if (!this.tripId) {
      this.error.set('Identifiant de trajet invalide.');
      this.loading.set(false);
      return;
    }

    this.tripsService.getById(this.tripId).subscribe({
      next: (trip) => {
        this.trip.set(trip);
        this.pickupId.set(trip.stopPoints[0]?.id ?? null);
        this.dropoffId.set(trip.stopPoints.at(-1)?.id ?? null);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Impossible de charger le détail du trajet.');
        this.loading.set(false);
      },
    });
  }
}
