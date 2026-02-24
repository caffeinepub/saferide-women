import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, User, Car, Phone } from 'lucide-react';
import type { RideRequest } from '../types';

interface CurrentRideStatusProps {
  ride: RideRequest;
  userRole: 'passenger' | 'driver';
}

export default function CurrentRideStatus({ ride, userRole }: CurrentRideStatusProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'secondary';
      case 'picked_up':
        return 'default';
      default:
        return 'outline';
    }
  };

  return (
    <Card className="border-primary">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Current Ride</CardTitle>
          <Badge variant={getStatusColor(ride.status)}>{ride.status}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-green-600" />
            <span className="font-medium">Pickup:</span>
            <span>{ride.pickup}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-red-600" />
            <span className="font-medium">Dropoff:</span>
            <span>{ride.dropoff}</span>
          </div>
        </div>

        {userRole === 'passenger' && ride.driverName && (
          <div className="border-t pt-4 space-y-2">
            <h4 className="font-semibold">Driver Details</h4>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{ride.driverName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Car className="h-4 w-4" />
              <span className="capitalize">{ride.vehicleType}</span>
            </div>
          </div>
        )}

        {userRole === 'driver' && (
          <div className="border-t pt-4 space-y-2">
            <h4 className="font-semibold">Passenger Details</h4>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{ride.passengerName}</span>
            </div>
          </div>
        )}

        <div className="flex gap-2">
          {ride.status === 'accepted' && userRole === 'driver' && (
            <Button className="flex-1">Mark as Picked Up</Button>
          )}
          {ride.status === 'picked_up' && userRole === 'driver' && (
            <Button className="flex-1">Complete Ride</Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
