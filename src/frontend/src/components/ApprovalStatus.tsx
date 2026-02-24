import { useIsCallerApproved, useRequestApproval } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, Clock, XCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function ApprovalStatus() {
  const { data: isApproved, isLoading } = useIsCallerApproved();
  const requestApproval = useRequestApproval();

  const handleRequestApproval = async () => {
    try {
      await requestApproval.mutateAsync();
      toast.success('Approval request submitted successfully!');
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
          Your account is approved! You can now use all features.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-yellow-600" />
          Approval Required
        </CardTitle>
        <CardDescription>
          Your account needs approval before you can book rides
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          To ensure the safety of our community, all new accounts require admin approval. 
          This process typically takes 24-48 hours.
        </p>
        <Button onClick={handleRequestApproval} disabled={requestApproval.isPending} className="w-full">
          {requestApproval.isPending ? 'Submitting...' : 'Request Approval'}
        </Button>
      </CardContent>
    </Card>
  );
}
