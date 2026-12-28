import { Routes } from '@angular/router';
import { TripDetailPage } from './pages/trip-detail/trip-detail-page';
import { TripsPage } from './pages/trips/trips-page';

export const routes: Routes = [
  { path: '', component: TripsPage },
  { path: 'trips/:id', component: TripDetailPage },
];
