import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trajet.model';

@Injectable({ providedIn: 'root' })
export class TrajetService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/trip';


  getAll(): Observable<Trip[]> {


    
    return this.http.get<Trip[]>(this.apiUrl);
  }

  getById(id: string): Observable<Trip> {
    return this.http.get<Trip>(`${this.apiUrl}/${id}`);
  }
}
