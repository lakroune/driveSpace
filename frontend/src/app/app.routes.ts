import { Routes } from '@angular/router';
import { TripDetailPageComponent } from './pages/trip-detail/trip-detail-page';
import { TripsPageComponent } from './pages/trips/trips-page';

export const routes: Routes = [
  { path: '', component: TripsPageComponent },
  { path: 'trips/:id', component: TripDetailPageComponent },
];
