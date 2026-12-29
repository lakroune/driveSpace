import { Component } from '@angular/core';
import { ButtonComponent } from '../../shared/button/button.component';

@Component({
  selector: 'app-trips-page',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './trips-page.html',
  styleUrl: './trips-page.css',
})
export class TripsPage {}
