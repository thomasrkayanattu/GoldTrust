import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "./StatusBadge";
import { Progress } from "@/components/ui/progress";
import { 
  Crown, 
  Users, 
  FileText, 
  CreditCard, 
  TrendingUp, 
  IndianRupee,
  CheckCircle,
  XCircle,
  Eye,
  BarChart3,
  Settings,
  Search
} from "lucide-react";

interface LoanApplication {
  id: string;
  customerName: string;
  amount: number;
  goldWeight: number;
  goldPurity: number;
  status: "pending" | "verified" | "approved" | "sanctioned" | "rejected";
  appliedDate: string;
  kycStatus: "verified" | "pending";
  goldStatus: "verified" | "pending";
}

interface AdminDashboardProps {
  loans?: LoanApplication[];
  onApproveLoan?: (loanId: string) => void;
  onRejectLoan?: (loanId: string) => void;
  onSanctionLoan?: (loanId: string) => void;
}

export function AdminDashboard({ 
  loans = [],
  onApproveLoan,
  onRejectLoan,
  onSanctionLoan
}: AdminDashboardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLoan, setSelectedLoan] = useState<LoanApplication | null>(null);

  // Mock data for demonstration
  const mockLoans: LoanApplication[] = [
    {
      id: "LN001",
      customerName: "John Doe",
      amount: 250000,
      goldWeight: 50,
      goldPurity: 22,
      status: "verified",
      appliedDate: "2024-01-20",
      kycStatus: "verified",
      goldStatus: "verified"
    },
    {
      id: "LN002",
      customerName: "Jane Smith",
      amount: 500000,
      goldWeight: 100,
      goldPurity: 24,
      status: "approved",
      appliedDate: "2024-01-19",
      kycStatus: "verified",
      goldStatus: "verified"
    },
    {
      id: "LN003",
      customerName: "Mike Johnson",
      amount: 150000,
      goldWeight: 30,
      goldPurity: 18,
      status: "pending",
      appliedDate: "2024-01-18",
      kycStatus: "pending",
      goldStatus: "pending"
    }
  ];

  const displayLoans = loans.length > 0 ? loans : mockLoans;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleLoanAction = (loanId: string, action: "approve" | "reject" | "sanction") => {
    console.log('Loan action:', { loanId, action });
    switch (action) {
      case "approve":
        onApproveLoan?.(loanId);
        break;
      case "reject":
        onRejectLoan?.(loanId);
        break;
      case "sanction":
        onSanctionLoan?.(loanId);
        break;
    }
    setSelectedLoan(null);
  };

  const stats = {
    totalUsers: 1247,
    activeLoans: displayLoans.length,
    totalDisbursed: 12500000,
    pendingApproval: displayLoans.filter(loan => loan.status === "verified").length,
    monthlyRevenue: 485000
  };

  const filteredLoans = displayLoans.filter(loan => 
    loan.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    loan.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage loans, users, and system operations</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-primary" />
            <span className="font-semibold">Admin Portal</span>
          </div>
          <Button variant="outline" data-testid="button-admin-settings">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Loans</p>
                <p className="text-2xl font-bold">{stats.activeLoans}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                <IndianRupee className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Disbursed</p>
                <p className="text-xl font-bold">{formatCurrency(stats.totalDisbursed)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
                <CreditCard className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Approval</p>
                <p className="text-2xl font-bold">{stats.pendingApproval}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                <p className="text-xl font-bold">{formatCurrency(stats.monthlyRevenue)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Charts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Business Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Loan Applications</span>
                <span className="text-sm text-muted-foreground">85%</span>
              </div>
              <Progress value={85} className="h-3" />
              <p className="text-xs text-muted-foreground">↑ 12% from last month</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Collection Rate</span>
                <span className="text-sm text-muted-foreground">92%</span>
              </div>
              <Progress value={92} className="h-3" />
              <p className="text-xs text-muted-foreground">↑ 5% from last month</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Customer Satisfaction</span>
                <span className="text-sm text-muted-foreground">96%</span>
              </div>
              <Progress value={96} className="h-3" />
              <p className="text-xs text-muted-foreground">↑ 3% from last month</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Loan Applications Management */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Loan Applications</CardTitle>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search loans..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  data-testid="input-search-loans"
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold">Loan Queue</h3>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filteredLoans.map((loan) => (
                  <Card key={loan.id} className="hover-elevate">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="font-semibold">{loan.customerName}</h4>
                          <p className="text-sm text-muted-foreground">ID: {loan.id}</p>
                        </div>
                        <StatusBadge status={loan.status} />
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Loan Amount:</span>
                          <span className="font-semibold font-mono">{formatCurrency(loan.amount)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Gold:</span>
                          <div className="flex gap-2">
                            <Badge variant="outline">{loan.goldWeight}g</Badge>
                            <Badge variant="outline">{loan.goldPurity}%</Badge>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Applied:</span>
                          <span className="text-sm">{loan.appliedDate}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Verification:</span>
                          <div className="flex gap-2">
                            <Badge className={loan.kycStatus === "verified" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" : ""}>
                              KYC: {loan.kycStatus}
                            </Badge>
                            <Badge className={loan.goldStatus === "verified" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" : ""}>
                              Gold: {loan.goldStatus}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="w-full"
                        onClick={() => setSelectedLoan(loan)}
                        data-testid={`button-review-loan-${loan.id}`}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Review Application
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Loan Review Panel */}
            {selectedLoan && (
              <div className="space-y-4">
                <h3 className="font-semibold">Loan Review</h3>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Application {selectedLoan.id}</span>
                      <StatusBadge status={selectedLoan.status} />
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <p className="font-semibold text-lg">{selectedLoan.customerName}</p>
                        <p className="text-sm text-muted-foreground">Applied on {selectedLoan.appliedDate}</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Loan Amount</p>
                          <p className="text-xl font-bold font-mono">{formatCurrency(selectedLoan.amount)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Gold Details</p>
                          <div className="flex gap-2">
                            <Badge>{selectedLoan.goldWeight}g</Badge>
                            <Badge>{selectedLoan.goldPurity}%</Badge>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-medium">Verification Status</p>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex items-center justify-between p-2 border rounded">
                            <span className="text-sm">KYC</span>
                            <StatusBadge status={selectedLoan.kycStatus} size="sm" />
                          </div>
                          <div className="flex items-center justify-between p-2 border rounded">
                            <span className="text-sm">Gold</span>
                            <StatusBadge status={selectedLoan.goldStatus} size="sm" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {selectedLoan.status === "verified" && (
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleLoanAction(selectedLoan.id, "approve")}
                          data-testid="button-approve-loan"
                          className="flex-1 bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                        <Button
                          onClick={() => handleLoanAction(selectedLoan.id, "reject")}
                          data-testid="button-reject-loan"
                          variant="destructive"
                          className="flex-1"
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Reject
                        </Button>
                      </div>
                    )}

                    {selectedLoan.status === "approved" && (
                      <Button
                        onClick={() => handleLoanAction(selectedLoan.id, "sanction")}
                        data-testid="button-sanction-loan"
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        <IndianRupee className="w-4 h-4 mr-2" />
                        Sanction & Disburse
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}