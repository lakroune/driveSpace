import { Component } from '@angular/core';
import { ButtonComponent } from '../../shared/button/button.component';
import { TripCardComponent } from '../../shared/card/trip-card.component';
import { InputComponent } from '../../shared/input/input.component';

@Component({
  selector: 'app-trips-page',
  standalone: true,
  imports: [ButtonComponent, TripCardComponent, InputComponent],
  templateUrl: './trips-page.html',
  styleUrl: './trips-page.css',
})
export class TripsPage { }
