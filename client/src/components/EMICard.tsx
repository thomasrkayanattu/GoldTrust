import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { StatusBadge } from "./StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Calendar, IndianRupee, CreditCard, AlertTriangle } from "lucide-react";

interface EMICardProps {
  emi: {
    id: string;
    loanId: string;
    amount: number;
    dueDate: string;
    status: "overdue" | "paid" | "pending";
    emiNumber: number;
    totalEmis: number;
    remainingAmount: number;
  };
  onPayEMI?: (emiId: string) => void;
}

export function EMICard({ emi, onPayEMI }: EMICardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getDaysUntilDue = (dueDate: string) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilDue = getDaysUntilDue(emi.dueDate);
  const progress = ((emi.emiNumber - 1) / emi.totalEmis) * 100;

  const isPaid = emi.status === "paid";
  const isOverdue = emi.status === "overdue";
  const isDueSoon = daysUntilDue <= 5 && daysUntilDue > 0;

  return (
    <Card className={`hover-elevate ${isOverdue ? 'border-destructive' : ''}`}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              EMI #{emi.emiNumber}
            </CardTitle>
            <p className="text-sm text-muted-foreground">Loan: {emi.loanId}</p>
          </div>
          <StatusBadge status={emi.status} />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">EMI Amount</p>
              <p className="font-bold font-mono text-lg">{formatCurrency(emi.amount)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Due Date</p>
              <p className="font-semibold">{emi.dueDate}</p>
              {!isPaid && (
                <p className={`text-xs ${daysUntilDue < 0 ? 'text-red-600' : daysUntilDue <= 5 ? 'text-yellow-600' : 'text-green-600'}`}>
                  {daysUntilDue < 0 ? `${Math.abs(daysUntilDue)} days overdue` : 
                   daysUntilDue === 0 ? 'Due today' : 
                   `${daysUntilDue} days left`}
                </p>
              )}
            </div>
          </div>
        </div>

        {isDueSoon && !isPaid && (
          <div className="flex items-center gap-2 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-md border border-yellow-200 dark:border-yellow-800">
            <AlertTriangle className="w-4 h-4 text-yellow-600" />
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              Payment due in {daysUntilDue} days
            </p>
          </div>
        )}

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>EMI Progress</span>
            <span>{emi.emiNumber} of {emi.totalEmis}</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Remaining Amount</p>
            <p className="font-semibold font-mono">{formatCurrency(emi.remainingAmount)}</p>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline">
              {emi.emiNumber}/{emi.totalEmis}
            </Badge>
          </div>
        </div>

        {!isPaid && (
          <Button 
            className="w-full"
            onClick={() => onPayEMI?.(emi.id)}
            data-testid={`button-pay-emi-${emi.id}`}
            variant={isOverdue ? "destructive" : "default"}
          >
            Pay EMI {formatCurrency(emi.amount)}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}