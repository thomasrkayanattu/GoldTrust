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
  AlertCircle,
  Package
} from "lucide-react";

interface Loan {
  id: string;
  amount: number;
  goldWeight: number;
  goldPurity: number;
  status: "pending" | "verified" | "approved" | "sanctioned" | "rejected";
  appliedDate: string;
  eligibleAmount: number;
}

interface EMI {
  id: string;
  loanId: string;
  amount: number;
  dueDate: string;
  status: "pending" | "paid" | "overdue";
  emiNumber: number;
  totalEmis: number;
  remainingAmount: number;
}

interface CustomerDashboardProps {
  user?: {
    name: string;
    kycStatus: "pending" | "verified" | "rejected";
    goldBalance: number;
    totalLoans: number;
    activeEmis: number;
  };
  loans?: Loan[];
  emis?: EMI[];
  onApplyLoan?: () => void;
  onUploadKYC?: () => void;
}

export function CustomerDashboard({ 
  user = {
    name: "John Doe",
    kycStatus: "pending",
    goldBalance: 0,
    totalLoans: 0,
    activeEmis: 0
  },
  loans = [],
  emis = [],
  onApplyLoan,
  onUploadKYC
}: CustomerDashboardProps) {
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const upcomingEMI = emis.find(emi => emi.status === "pending");
  const isFirstTimeUser = user.totalLoans === 0 && user.goldBalance === 0;

  return (
    <div className="space-y-6 p-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Welcome, {user.name}</h1>
          <p className="text-muted-foreground">
            {isFirstTimeUser ? "Start your gold finance journey" : "Manage your gold finance portfolio"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={user.kycStatus} />
        </div>
      </div>

      {/* First Time User Welcome */}
      {isFirstTimeUser && (
        <Card className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Package className="w-8 h-8 text-blue-600" />
              <div className="flex-1">
                <h3 className="font-semibold text-blue-800 dark:text-blue-200">
                  Welcome to GoldFinance!
                </h3>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  Complete your KYC verification and start applying for gold-backed loans. Your journey to financial freedom begins here.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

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
                {user.goldBalance === 0 && (
                  <p className="text-xs text-muted-foreground">No gold yet</p>
                )}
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
                {user.totalLoans === 0 && (
                  <p className="text-xs text-muted-foreground">Apply for your first loan</p>
                )}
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
                {user.activeEmis === 0 && (
                  <p className="text-xs text-muted-foreground">No EMIs pending</p>
                )}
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
                {user.goldBalance === 0 && (
                  <p className="text-xs text-muted-foreground">Start investing in gold</p>
                )}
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
              disabled={user.kycStatus !== "verified"}
            >
              <PlusCircle className="w-5 h-5 mr-3" />
              {isFirstTimeUser ? "Apply for Your First Loan" : "Apply for New Loan"}
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              size="lg"
              data-testid="button-view-wallet"
            >
              <Wallet className="w-5 h-5 mr-3" />
              {user.goldBalance > 0 ? "View Gold Wallet" : "Start Gold Investment"}
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              size="lg"
              data-testid="button-view-emis"
              disabled={user.activeEmis === 0}
            >
              <CreditCard className="w-5 h-5 mr-3" />
              {user.activeEmis > 0 ? "Track EMI Payments" : "No EMIs to Track"}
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
            {loans.length > 0 ? (
              loans.map((loan) => (
                <LoanStatusCard key={loan.id} loan={loan} />
              ))
            ) : (
              <Card className="border-dashed border-2 border-muted-foreground/25">
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="font-semibold text-muted-foreground mb-2">No Loan Applications</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {user.kycStatus === "verified" 
                        ? "You haven't applied for any loans yet. Start by applying for your first loan." 
                        : "Complete your KYC verification to apply for loans."
                      }
                    </p>
                    {user.kycStatus === "verified" && (
                      <Button onClick={onApplyLoan} data-testid="button-apply-first-loan">
                        <PlusCircle className="w-4 h-4 mr-2" />
                        Apply for Loan
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Upcoming EMIs</h2>
          <div className="space-y-4">
            {emis.length > 0 ? (
              emis.map((emi) => (
                <EMICard key={emi.id} emi={emi} />
              ))
            ) : (
              <Card className="border-dashed border-2 border-muted-foreground/25">
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <CreditCard className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="font-semibold text-muted-foreground mb-2">No EMIs Scheduled</h3>
                    <p className="text-sm text-muted-foreground">
                      You don't have any EMI payments scheduled. EMIs will appear here once your loan is sanctioned.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}