import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LoanStatusCard } from "./LoanStatusCard";
import { EMICard } from "./EMICard";
import { GoldWallet } from "./GoldWallet";
import { StatusBadge } from "./StatusBadge";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  CreditCard, 
  Wallet, 
  Shield, 
  PlusCircle, 
  FileText,
  TrendingUp,
  AlertCircle
} from "lucide-react";

interface CustomerDashboardProps {
  user?: {
    name: string;
    kycStatus: "pending" | "verified" | "rejected";
    goldBalance: number;
    totalLoans: number;
    activeEmis: number;
  };
  onApplyLoan?: () => void;
  onUploadKYC?: () => void;
}

export function CustomerDashboard({ 
  user = {
    name: "John Doe",
    kycStatus: "verified",
    goldBalance: 125.5,
    totalLoans: 2,
    activeEmis: 3
  },
  onApplyLoan,
  onUploadKYC
}: CustomerDashboardProps) {
  
  // Mock data for demonstration
  const mockLoans = [
    {
      id: "LN001",
      amount: 250000,
      goldWeight: 50,
      goldPurity: 22,
      status: "sanctioned" as const,
      appliedDate: "2024-01-15",
      eligibleAmount: 275000
    },
    {
      id: "LN002",
      amount: 500000,
      goldWeight: 100,
      goldPurity: 24,
      status: "verified" as const,
      appliedDate: "2024-01-10",
      eligibleAmount: 550000
    }
  ];

  const mockEmis = [
    {
      id: "EMI001",
      loanId: "LN001",
      amount: 12500,
      dueDate: "2024-01-25",
      status: "pending" as const,
      emiNumber: 3,
      totalEmis: 24,
      remainingAmount: 275000
    },
    {
      id: "EMI002",
      loanId: "LN001",
      amount: 12500,
      dueDate: "2024-02-25",
      status: "pending" as const,
      emiNumber: 4,
      totalEmis: 24,
      remainingAmount: 262500
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const upcomingEMI = mockEmis[0];

  return (
    <div className="space-y-6 p-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Welcome, {user.name}</h1>
          <p className="text-muted-foreground">Manage your gold finance portfolio</p>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={user.kycStatus} />
        </div>
      </div>

      {/* KYC Alert */}
      {user.kycStatus !== "verified" && (
        <Card className="border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <AlertCircle className="w-8 h-8 text-yellow-600" />
              <div className="flex-1">
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-200">
                  KYC Verification Required
                </h3>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  Complete your KYC verification to access all features and apply for loans.
                </p>
              </div>
              <Button 
                onClick={onUploadKYC}
                data-testid="button-upload-kyc"
                className="bg-yellow-600 hover:bg-yellow-700 text-white"
              >
                <Shield className="w-4 h-4 mr-2" />
                Complete KYC
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Wallet className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Gold Balance</p>
                <p className="text-2xl font-bold">{user.goldBalance}g</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Loans</p>
                <p className="text-2xl font-bold">{user.totalLoans}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <CreditCard className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending EMIs</p>
                <p className="text-2xl font-bold">{user.activeEmis}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Portfolio Value</p>
                <p className="text-2xl font-bold">{formatCurrency(user.goldBalance * 6500)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming EMI Alert */}
      {upcomingEMI && (
        <Card className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <CreditCard className="w-8 h-8 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-blue-800 dark:text-blue-200">
                    Upcoming EMI Payment
                  </h3>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    {formatCurrency(upcomingEMI.amount)} due on {upcomingEMI.dueDate}
                  </p>
                </div>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white" data-testid="button-pay-emi-quick">
                Pay Now
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              onClick={onApplyLoan}
              data-testid="button-apply-loan"
              className="w-full justify-start"
              size="lg"
            >
              <PlusCircle className="w-5 h-5 mr-3" />
              Apply for New Loan
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              size="lg"
              data-testid="button-view-wallet"
            >
              <Wallet className="w-5 h-5 mr-3" />
              View Gold Wallet
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              size="lg"
              data-testid="button-view-emis"
            >
              <CreditCard className="w-5 h-5 mr-3" />
              Track EMI Payments
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gold Price Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{formatCurrency(6500)}/g</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600">+2.5% from yesterday</span>
              </div>
              <Badge className="mt-3 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                24K Gold
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Recent Loan Applications</h2>
          <div className="space-y-4">
            {mockLoans.map((loan) => (
              <LoanStatusCard key={loan.id} loan={loan} />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Upcoming EMIs</h2>
          <div className="space-y-4">
            {mockEmis.map((emi) => (
              <EMICard key={emi.id} emi={emi} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}