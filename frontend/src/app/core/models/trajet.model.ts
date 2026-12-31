import { PointArret } from './point-arret.model';

export interface Trip {
  id: number;
  conductorId: number;
  vehicleId: number;
  departureCity: string;
  arrivalCity: string;
  departureTime: string;
  offeredSeats: number;
  status: string;
  stopPoints: PointArret[];
}
