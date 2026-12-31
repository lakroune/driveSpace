import { Routes } from '@angular/router';
import { TrajetDetailComponent } from './features/trajets/components/trajet-detail/trajet-detail';
import { TrajetListComponent } from './features/trajets/components/trajet-list/trajet-list';

export const routes: Routes = [
  { path: '', component: TrajetListComponent },
  { path: 'trips/:id', component: TrajetDetailComponent },
];
