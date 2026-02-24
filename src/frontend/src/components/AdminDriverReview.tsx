import { useSetApproval } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { ApprovalStatus } from '../backend';
import type { UserApprovalInfo } from '../backend';

interface AdminDriverReviewProps {
  approvals: UserApprovalInfo[];
}

export default function AdminDriverReview({ approvals }: AdminDriverReviewProps) {
  const setApproval = useSetApproval();

  const handleApproval = async (user: any, status: ApprovalStatus) => {
    try {
      await setApproval.mutateAsync({ user, status });
      toast.success(`User ${status === ApprovalStatus.approved ? 'approved' : 'rejected'} successfully`);
    } catch (error) {
      console.error('Approval error:', error);
      toast.error('Failed to update approval status');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-600"><CheckCircle className="h-3 w-3 mr-1" />Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" />Rejected</Badge>;
      default:
        return <Badge variant="secondary"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
    }
  };

  if (approvals.length === 0) {
    return (
      <p className="text-center text-muted-foreground py-8">
        No approval requests at this time.
      </p>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Principal ID</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {approvals.map((approval) => (
            <TableRow key={approval.principal.toString()}>
              <TableCell className="font-mono text-xs">
                {approval.principal.toString().slice(0, 20)}...
              </TableCell>
              <TableCell>{getStatusBadge(approval.status)}</TableCell>
              <TableCell>
                <div className="flex gap-2">
                  {approval.status === 'pending' && (
                    <>
                      <Button
                        size="sm"
                        onClick={() => handleApproval(approval.principal, ApprovalStatus.approved)}
                        disabled={setApproval.isPending}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleApproval(approval.principal, ApprovalStatus.rejected)}
                        disabled={setApproval.isPending}
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </>
                  )}
                  {approval.status !== 'pending' && (
                    <span className="text-sm text-muted-foreground">No actions available</span>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
