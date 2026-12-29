import { Component } from '@angular/core';
import { ButtonComponent } from '../../shared/button/button.component';
import { TripCardComponent } from '../../shared/card/trip-card.component';
import { InputComponent } from '../../shared/input/input.component';
import { LinkComponent } from '../../shared/link/link.component';

@Component({
  selector: 'app-trips-page',
  standalone: true,
  imports: [ButtonComponent, TripCardComponent, InputComponent, LinkComponent],
  templateUrl: './trips-page.component.html',
  styleUrl: './trips-page.component.css',
})
export class TripsPageComponent { }
