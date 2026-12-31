import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TripCardComponent } from '../trajet-card/trajet-card';
import { LoadingComponent } from '../../../../shared/components/loading/loading.component';
import { Trip } from '../../../../core/models/trajet.model';
import { TrajetService } from '../../../../core/services/trajet.service';

@Component({
  selector: 'app-trips-page',
  standalone: true,
  imports: [DatePipe, TripCardComponent, LoadingComponent],
  templateUrl: './trajet-list.html',
  styleUrl: './trajet-list.css',
})


export class TrajetListComponent {


  private readonly tripsService = inject(TrajetService);


  readonly trips = signal<Trip[]>([]);

  readonly departureFilter = signal('');

  readonly arrivalFilter = signal('');



  readonly filteredTrips = computed(() => {


    const departure = this.departureFilter().trim().toLowerCase();
    const arrival = this.arrivalFilter().trim().toLowerCase();

    return this.trips().filter((trip) =>

      trip.departureCity.toLowerCase().includes(departure)

      && trip.arrivalCity.toLowerCase().includes(arrival)

      && 
      
      trip.stopPoints.findIndex((stop) => stop.city === trip.departureCity)

      < trip.stopPoints.findIndex((stop) => stop.city === trip.arrivalCity),

    );
  });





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
