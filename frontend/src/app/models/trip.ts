export interface StopPoint {
  id: number;
  city: string;
  stopOrder: number;
  passageTime: string;
  priceFromDeparture: number;
}

export interface Trip {
  id: number;
  conductorId: number;
  vehicleId: number;
  departureCity: string;
  arrivalCity: string;
  departureTime: string;
  offeredSeats: number;
  status: string;
  stopPoints: StopPoint[];
}
