import { useState } from 'react';
import { useSaveCallerUserProfile } from '../hooks/useQueries';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { RoleType, VehicleType } from '../types';
import { toast } from 'sonner';

export default function ProfileSetupModal() {
  const [name, setName] = useState('');
  const [roleType, setRoleType] = useState<RoleType>('passenger');
  const [phone, setPhone] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleType>('bike');
  const [vehicleRegistration, setVehicleRegistration] = useState('');
  const [vehicleColor, setVehicleColor] = useState('');

  const saveProfile = useSaveCallerUserProfile();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error('Please enter your name');
      return;
    }

    if (roleType === 'driver' && (!phone || !vehicleRegistration || !vehicleColor)) {
      toast.error('Please fill in all driver details');
      return;
    }

    try {
      await saveProfile.mutateAsync({
        name: name.trim(),
        roleType,
        phone: roleType === 'driver' ? phone : undefined,
        vehicleType: roleType === 'driver' ? vehicleType : undefined,
        vehicleRegistration: roleType === 'driver' ? vehicleRegistration : undefined,
        vehicleColor: roleType === 'driver' ? vehicleColor : undefined,
      });
      toast.success('Profile created successfully!');
    } catch (error) {
      console.error('Profile setup error:', error);
      toast.error('Failed to create profile. Please try again.');
    }
  };

  return (
    <Dialog open={true}>
      <DialogContent className="sm:max-w-md" onPointerDownOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>Welcome to SafeRide Women</DialogTitle>
          <DialogDescription>
            Let's set up your profile to get started. Choose your role and provide your details.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label>I want to use SafeRide as a *</Label>
            <RadioGroup value={roleType} onValueChange={(value) => setRoleType(value as RoleType)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="passenger" id="passenger" />
                <Label htmlFor="passenger" className="font-normal cursor-pointer">
                  Passenger - Book rides
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="driver" id="driver" />
                <Label htmlFor="driver" className="font-normal cursor-pointer">
                  Driver - Provide rides
                </Label>
              </div>
            </RadioGroup>
          </div>

          {roleType === 'driver' && (
            <>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vehicleType">Vehicle Type *</Label>
                <Select value={vehicleType} onValueChange={(value) => setVehicleType(value as VehicleType)}>
                  <SelectTrigger id="vehicleType">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bike">Bike</SelectItem>
                    <SelectItem value="scooty">Scooty</SelectItem>
                    <SelectItem value="car">Car</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="vehicleRegistration">Vehicle Registration Number *</Label>
                <Input
                  id="vehicleRegistration"
                  value={vehicleRegistration}
                  onChange={(e) => setVehicleRegistration(e.target.value)}
                  placeholder="ABC-1234"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vehicleColor">Vehicle Color *</Label>
                <Input
                  id="vehicleColor"
                  value={vehicleColor}
                  onChange={(e) => setVehicleColor(e.target.value)}
                  placeholder="e.g., Red, Blue, White"
                  required
                />
              </div>
            </>
          )}

          <Button type="submit" className="w-full" disabled={saveProfile.isPending}>
            {saveProfile.isPending ? 'Creating Profile...' : 'Complete Setup'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
