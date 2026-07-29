export type VehicleType = 'bike' | 'auto' | 'taxi';

export interface Scene {
  id: number;
  start: number;
  end: number;
  title: string;
  tamilText: string;
  englishText: string;
  promptKey: string;
  vehicle: VehicleType;
  description: string;
}

export interface RideRequest {
  id: string;
  customerName: string;
  pickup: string;
  dropoff: string;
  fare: number;
  distance: string;
  vehicleType: VehicleType;
  timeAgo: string;
  status: 'pending' | 'accepted' | 'expired' | 'rejected';
}

export interface DriverStats {
  totalRidesAccepted: number;
  timeSavedMinutes: number;
  extraEarningsINR: number;
  activeStreakDays: number;
}
