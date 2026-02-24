import { useGetAvailableRides, useAcceptRide } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { MapPin, DollarSign, User } from 'lucide-react';
import { toast } from 'sonner';

export default function DriverAvailableRides() {
  const { data: rides = [], isLoading } = useGetAvailableRides();
  const acceptRide = useAcceptRide();

  const handleAcceptRide = async (rideId: string) => {
    try {
      await acceptRide.mutateAsync(rideId);
      toast.success('Ride accepted! Navigate to the pickup location.');
    } catch (error) {
      console.error('Accept ride error:', error);
      toast.error('Failed to accept ride. Backend functionality not yet implemented.');
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Available Ride Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Available Ride Requests</CardTitle>
        <CardDescription>Accept rides that match your vehicle type</CardDescription>
      </CardHeader>
      <CardContent>
        {rides.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No ride requests available at the moment. Check back soon!
          </p>
        ) : (
          <div className="space-y-4">
            {rides.map((ride) => (
              <div key={ride.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-green-600" />
                      <span className="font-medium">Pickup:</span>
                      <span>{ride.pickup}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-red-600" />
                      <span className="font-medium">Dropoff:</span>
                      <span>{ride.dropoff}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <User className="h-4 w-4" />
                      <span>Passenger: {ride.passengerName}</span>
                    </div>
                  </div>
                  <div className="text-right space-y-2">
                    <Badge className="capitalize">{ride.vehicleType}</Badge>
                    <div className="flex items-center gap-1 text-lg font-bold">
                      <DollarSign className="h-5 w-5" />
                      {ride.fare}
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => handleAcceptRide(ride.id)}
                  disabled={acceptRide.isPending}
                  className="w-full"
                >
                  {acceptRide.isPending ? 'Accepting...' : 'Accept Ride'}
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
