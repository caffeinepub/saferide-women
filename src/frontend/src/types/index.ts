import type { Principal } from '@icp-sdk/core/principal';

export type RoleType = 'passenger' | 'driver';

export type VehicleType = 'bike' | 'scooty' | 'car';

export type RideStatus = 'pending' | 'accepted' | 'picked_up' | 'completed' | 'cancelled';

export type DocumentType = 'license' | 'aadhar' | 'vehicle_registration';

export interface UserProfile {
  name: string;
  roleType: RoleType;
  phone?: string;
  // Driver-specific fields
  vehicleType?: VehicleType;
  vehicleRegistration?: string;
  vehicleColor?: string;
  averageRating?: number;
  totalRides?: number;
}

export interface PredefinedArea {
  id: string;
  name: string;
  displayName: string;
}

export interface RideRequest {
  id: string;
  passengerId: string;
  passengerName: string;
  driverId?: string;
  driverName?: string;
  pickup: string;
  dropoff: string;
  vehicleType: VehicleType;
  fare: number;
  status: RideStatus;
  createdAt: number;
  completedAt?: number;
  passengerRating?: number;
  driverRating?: number;
}

export interface DriverApplication {
  driverId: Principal;
  name: string;
  phone: string;
  vehicleType: VehicleType;
  vehicleRegistration: string;
  vehicleColor: string;
  documents: {
    license?: string;
    aadhar?: string;
    vehicleRegistration?: string;
  };
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: number;
}

export interface FareCalculation {
  distance: number;
  baseRate: number;
  totalFare: number;
  vehicleType: VehicleType;
}
