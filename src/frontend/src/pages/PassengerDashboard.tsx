import { useGetCallerUserProfile, useIsCallerApproved, useGetCurrentRide, useGetPassengerRides } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import RideRequestForm from '../components/RideRequestForm';
import PassengerRideHistory from '../components/PassengerRideHistory';
import CurrentRideStatus from '../components/CurrentRideStatus';
import ApprovalStatus from '../components/ApprovalStatus';
import { AlertCircle } from 'lucide-react';

export default function PassengerDashboard() {
  const { data: userProfile, isLoading: profileLoading } = useGetCallerUserProfile();
  const { data: isApproved, isLoading: approvalLoading } = useIsCallerApproved();
  const { data: currentRide } = useGetCurrentRide();
  const { data: rideHistory = [] } = useGetPassengerRides();

  if (profileLoading || approvalLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-12 w-64 mb-8" />
        <div className="grid md:grid-cols-2 gap-6">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (!userProfile || userProfile.roleType !== 'passenger') {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            This dashboard is only accessible to passengers. Please check your profile settings.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome, {userProfile.name}!</h1>
        <p className="text-muted-foreground">Book a ride or view your ride history</p>
      </div>

      {!isApproved && (
        <div className="mb-6">
          <ApprovalStatus />
        </div>
      )}

      {isApproved && (
        <>
          {currentRide && (
            <div className="mb-6">
              <CurrentRideStatus ride={currentRide} userRole="passenger" />
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Book a New Ride</CardTitle>
                <CardDescription>Select your pickup and dropoff locations</CardDescription>
              </CardHeader>
              <CardContent>
                <RideRequestForm />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
                <CardDescription>Your ride statistics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Rides</span>
                  <span className="text-2xl font-bold">{rideHistory.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Average Rating</span>
                  <span className="text-2xl font-bold">{userProfile.averageRating?.toFixed(1) || 'N/A'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Active Ride</span>
                  <span className="text-2xl font-bold">{currentRide ? 'Yes' : 'No'}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <PassengerRideHistory />
        </>
      )}
    </div>
  );
}
