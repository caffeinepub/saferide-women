import { useIsCallerApproved, useRequestApproval } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function DriverApprovalStatus() {
  const { data: isApproved, isLoading } = useIsCallerApproved();
  const requestApproval = useRequestApproval();

  const handleRequestApproval = async () => {
    try {
      await requestApproval.mutateAsync();
      toast.success('Approval request submitted! Please upload your documents below.');
    } catch (error) {
      console.error('Approval request error:', error);
      toast.error('Failed to submit approval request');
    }
  };

  if (isLoading) {
    return null;
  }

  if (isApproved) {
    return (
      <Alert className="border-green-200 bg-green-50 dark:bg-green-950">
        <CheckCircle className="h-4 w-4 text-green-600" />
        <AlertDescription className="text-green-800 dark:text-green-200">
          Your driver account is approved! You can now accept ride requests.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-yellow-600" />
          Driver Verification Required
        </CardTitle>
        <CardDescription>
          Complete the verification process to start accepting rides
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            To ensure passenger safety, all drivers must complete document verification. 
            This includes uploading your driver's license and vehicle registration.
          </AlertDescription>
        </Alert>

        <div className="space-y-2">
          <h4 className="font-semibold text-sm">Verification Steps:</h4>
          <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
            <li>Request approval (click button below)</li>
            <li>Upload required documents (license, vehicle registration)</li>
            <li>Wait for admin review (24-48 hours)</li>
            <li>Start accepting rides once approved</li>
          </ol>
        </div>

        <Button onClick={handleRequestApproval} disabled={requestApproval.isPending} className="w-full">
          {requestApproval.isPending ? 'Submitting...' : 'Request Driver Approval'}
        </Button>
      </CardContent>
    </Card>
  );
}
