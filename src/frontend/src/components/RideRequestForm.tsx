import { useState } from 'react';
import { useGetAvailableAreas, useCreateRideRequest } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { VehicleType } from '../types';
import { toast } from 'sonner';
import { MapPin, Car } from 'lucide-react';

export default function RideRequestForm() {
  const { data: areas = [] } = useGetAvailableAreas();
  const { identity } = useInternetIdentity();
  const createRide = useCreateRideRequest();

  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleType>('bike');
  const [notes, setNotes] = useState('');

  const calculateFare = () => {
    // Mock fare calculation based on vehicle type
    const baseRates = { bike: 50, scooty: 60, car: 100 };
    const distanceMultiplier = Math.random() * 5 + 1; // Mock distance
    return Math.round(baseRates[vehicleType] * distanceMultiplier);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!pickup || !dropoff) {
      toast.error('Please select both pickup and dropoff locations');
      return;
    }

    if (pickup === dropoff) {
      toast.error('Pickup and dropoff locations must be different');
      return;
    }

    const fare = calculateFare();
    const passengerId = identity?.getPrincipal().toString() || '';

    try {
      await createRide.mutateAsync({
        passengerId,
        passengerName: '',
        pickup,
        dropoff,
        vehicleType,
        fare,
      });
      toast.success(`Ride request created! Estimated fare: $${fare}`);
      setPickup('');
      setDropoff('');
      setNotes('');
    } catch (error) {
      console.error('Ride request error:', error);
      toast.error('Failed to create ride request. Backend functionality not yet implemented.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="pickup" className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          Pickup Location
        </Label>
        <Select value={pickup} onValueChange={setPickup}>
          <SelectTrigger id="pickup">
            <SelectValue placeholder="Select pickup location" />
          </SelectTrigger>
          <SelectContent>
            {areas.map((area) => (
              <SelectItem key={area.id} value={area.name}>
                {area.displayName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="dropoff" className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          Dropoff Location
        </Label>
        <Select value={dropoff} onValueChange={setDropoff}>
          <SelectTrigger id="dropoff">
            <SelectValue placeholder="Select dropoff location" />
          </SelectTrigger>
          <SelectContent>
            {areas.map((area) => (
              <SelectItem key={area.id} value={area.name}>
                {area.displayName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="vehicleType" className="flex items-center gap-2">
          <Car className="h-4 w-4" />
          Vehicle Type
        </Label>
        <Select value={vehicleType} onValueChange={(value) => setVehicleType(value as VehicleType)}>
          <SelectTrigger id="vehicleType">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="bike">Bike - Most economical</SelectItem>
            <SelectItem value="scooty">Scooty - Comfortable</SelectItem>
            <SelectItem value="car">Car - Premium</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Additional Notes (Optional)</Label>
        <Textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any special instructions for the driver..."
          rows={3}
        />
      </div>

      {pickup && dropoff && pickup !== dropoff && (
        <div className="p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground mb-1">Estimated Fare</p>
          <p className="text-2xl font-bold">${calculateFare()}</p>
        </div>
      )}

      <Button type="submit" className="w-full" disabled={createRide.isPending}>
        {createRide.isPending ? 'Requesting...' : 'Request Ride'}
      </Button>
    </form>
  );
}
