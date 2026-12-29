import { Component } from '@angular/core';
import { ButtonComponent } from '../../components/button/button.component';
import { TripCardComponent } from '../../components/card/trip-card.component';
import { InputComponent } from '../../components/input/input.component';
import { LinkComponent } from '../../components/link/link.component';

@Component({
  selector: 'app-trips-page',
  standalone: true,
  imports: [ButtonComponent, TripCardComponent, InputComponent, LinkComponent],
  templateUrl: './trips-page.component.html',
  styleUrl: './trips-page.component.css',
})
export class TripsPageComponent { }
