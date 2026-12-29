import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { inject } from '@angular/core';

@Component({
  selector: 'app-trip-detail-page',
  standalone: true,
  templateUrl: './trip-detail-page.component.html',
  styleUrl: './trip-detail-page.component.css',
})
export class TripDetailPageComponent {
  private readonly route = inject(ActivatedRoute);

  readonly tripId = this.route.snapshot.paramMap.get('id') ?? '';
  readonly departure = 'Ville G';
  readonly arrival = 'Ville H';
  readonly departureTime = '14:30';
  readonly arrivalTime = '16:00';
  readonly pricePerPlace = 120;
  readonly remainingSeats = 2;
  readonly segmentPrice = this.pricePerPlace;
}
