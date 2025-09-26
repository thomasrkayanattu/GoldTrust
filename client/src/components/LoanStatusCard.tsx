import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Coins, Calendar, IndianRupee } from "lucide-react";

interface LoanStatusCardProps {
  loan: {
    id: string;
    amount: number;
    goldWeight: number;
    goldPurity: number;
    status: "pending" | "verified" | "approved" | "sanctioned" | "rejected";
    appliedDate: string;
    eligibleAmount?: number;
  };
  onViewDetails?: (loanId: string) => void;
}

export function LoanStatusCard({ loan, onViewDetails }: LoanStatusCardProps) {
  const progressMap = {
    pending: 25,
    verified: 50,
    approved: 75,
    sanctioned: 100,
    rejected: 0
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <Card className="hover-elevate">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">Loan Application</CardTitle>
            <p className="text-sm text-muted-foreground">ID: {loan.id}</p>
          </div>
          <StatusBadge status={loan.status} />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Loan Amount</p>
              <p className="font-semibold font-mono">{formatCurrency(loan.amount)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Applied Date</p>
              <p className="font-semibold">{loan.appliedDate}</p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Coins className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Gold Details</span>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline">
              {loan.goldWeight}g
            </Badge>
            <Badge variant="outline">
              {loan.goldPurity}% purity
            </Badge>
            {loan.eligibleAmount && (
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                Eligible: {formatCurrency(loan.eligibleAmount)}
              </Badge>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Application Progress</span>
            <span>{progressMap[loan.status]}%</span>
          </div>
          <Progress value={progressMap[loan.status]} className="h-2" />
        </div>

        <Button 
          variant="outline" 
          className="w-full"
          onClick={() => onViewDetails?.(loan.id)}
          data-testid={`button-view-loan-${loan.id}`}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}