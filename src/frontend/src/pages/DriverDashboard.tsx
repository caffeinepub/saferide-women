import { useGetCallerUserProfile, useIsCallerApproved, useGetCurrentRide, useGetDriverRides, useGetAvailableRides } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import DriverApprovalStatus from '../components/DriverApprovalStatus';
import DriverDocumentUpload from '../components/DriverDocumentUpload';
import DriverAvailableRides from '../components/DriverAvailableRides';
import CurrentRideStatus from '../components/CurrentRideStatus';
import DriverRideHistory from '../components/DriverRideHistory';
import { AlertCircle } from 'lucide-react';

export default function DriverDashboard() {
  const { data: userProfile, isLoading: profileLoading } = useGetCallerUserProfile();
  const { data: isApproved, isLoading: approvalLoading } = useIsCallerApproved();
  const { data: currentRide } = useGetCurrentRide();
  const { data: rideHistory = [] } = useGetDriverRides();
  const { data: availableRides = [] } = useGetAvailableRides();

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

  if (!userProfile || userProfile.roleType !== 'driver') {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            This dashboard is only accessible to drivers. Please check your profile settings.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Driver Dashboard</h1>
        <p className="text-muted-foreground">Welcome, {userProfile.name}!</p>
      </div>

      {!isApproved ? (
        <div className="space-y-6">
          <DriverApprovalStatus />
          <DriverDocumentUpload />
        </div>
      ) : (
        <>
          {currentRide && (
            <div className="mb-6">
              <CurrentRideStatus ride={currentRide} userRole="driver" />
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Total Rides</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{rideHistory.length}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Average Rating</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{userProfile.averageRating?.toFixed(1) || 'N/A'}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Available Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{availableRides.length}</p>
              </CardContent>
            </Card>
          </div>

          <div className="mb-8">
            <DriverAvailableRides />
          </div>

          <DriverRideHistory />
        </>
      )}
    </div>
  );
}
