import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "./StatusBadge";
import { 
  Shield, 
  FileText, 
  CheckCircle, 
  XCircle, 
  Search, 
  Eye,
  AlertTriangle,
  Users,
  Coins,
  Clock
} from "lucide-react";

interface KYCTask {
  id: string;
  customerName: string;
  documentType: string;
  submittedDate: string;
  status: "pending" | "verified" | "rejected";
}

interface GoldVerificationTask {
  id: string;
  customerName: string;
  goldWeight: number;
  goldPurity: number;
  loanAmount: number;
  submittedDate: string;
  status: "pending" | "verified" | "rejected";
}

interface StaffDashboardProps {
  kycTasks?: KYCTask[];
  goldTasks?: GoldVerificationTask[];
  onVerifyKYC?: (taskId: string, status: "verified" | "rejected", reason?: string) => void;
  onVerifyGold?: (taskId: string, status: "verified" | "rejected", reason?: string) => void;
}

export function StaffDashboard({ 
  kycTasks = [],
  goldTasks = [],
  onVerifyKYC,
  onVerifyGold
}: StaffDashboardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [verificationReason, setVerificationReason] = useState("");
  const [activeTab, setActiveTab] = useState<"kyc" | "gold">("kyc");

  // Mock data for demonstration
  const mockKYCTasks: KYCTask[] = [
    {
      id: "KYC001",
      customerName: "John Doe",
      documentType: "PAN Card",
      submittedDate: "2024-01-20",
      status: "pending"
    },
    {
      id: "KYC002", 
      customerName: "Jane Smith",
      documentType: "Aadhaar Card",
      submittedDate: "2024-01-19",
      status: "pending"
    },
    {
      id: "KYC003",
      customerName: "Mike Johnson",
      documentType: "Income Proof",
      submittedDate: "2024-01-18",
      status: "verified"
    }
  ];

  const mockGoldTasks: GoldVerificationTask[] = [
    {
      id: "GOLD001",
      customerName: "Sarah Wilson",
      goldWeight: 50,
      goldPurity: 22,
      loanAmount: 250000,
      submittedDate: "2024-01-20",
      status: "pending"
    },
    {
      id: "GOLD002",
      customerName: "David Brown", 
      goldWeight: 100,
      goldPurity: 24,
      loanAmount: 500000,
      submittedDate: "2024-01-19",
      status: "pending"
    }
  ];

  const displayKYCTasks = kycTasks.length > 0 ? kycTasks : mockKYCTasks;
  const displayGoldTasks = goldTasks.length > 0 ? goldTasks : mockGoldTasks;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleVerify = (taskId: string, taskType: "kyc" | "gold", status: "verified" | "rejected") => {
    console.log('Verify task:', { taskId, taskType, status, reason: verificationReason });
    
    if (taskType === "kyc") {
      onVerifyKYC?.(taskId, status, verificationReason);
    } else {
      onVerifyGold?.(taskId, status, verificationReason);
    }
    
    setSelectedTask(null);
    setVerificationReason("");
  };

  const pendingKYC = displayKYCTasks.filter(task => task.status === "pending").length;
  const pendingGold = displayGoldTasks.filter(task => task.status === "pending").length;

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Staff Dashboard</h1>
          <p className="text-muted-foreground">Verify customer documents and gold details</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            <span className="font-semibold">Staff Portal</span>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending KYC</p>
                <p className="text-2xl font-bold">{pendingKYC}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                <Coins className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Gold</p>
                <p className="text-2xl font-bold">{pendingGold}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Verified Today</p>
                <p className="text-2xl font-bold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Rejected Today</p>
                <p className="text-2xl font-bold">3</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search by customer name or task ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  data-testid="input-search-tasks"
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={activeTab === "kyc" ? "default" : "outline"}
                onClick={() => setActiveTab("kyc")}
                data-testid="button-tab-kyc"
                className="flex items-center gap-2"
              >
                <Shield className="w-4 h-4" />
                KYC Tasks ({pendingKYC})
              </Button>
              <Button
                variant={activeTab === "gold" ? "default" : "outline"}
                onClick={() => setActiveTab("gold")}
                data-testid="button-tab-gold"
                className="flex items-center gap-2"
              >
                <Coins className="w-4 h-4" />
                Gold Tasks ({pendingGold})
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tasks List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">
            {activeTab === "kyc" ? "KYC Verification Tasks" : "Gold Verification Tasks"}
          </h2>
          <div className="space-y-4">
            {activeTab === "kyc" && displayKYCTasks.map((task) => (
              <Card key={task.id} className="hover-elevate">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold">{task.customerName}</h4>
                      <p className="text-sm text-muted-foreground">ID: {task.id}</p>
                    </div>
                    <StatusBadge status={task.status} />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary" />
                      <span className="text-sm">{task.documentType}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Submitted: {task.submittedDate}
                    </p>
                  </div>

                  {task.status === "pending" && (
                    <div className="flex gap-2 mt-4">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setSelectedTask({ ...task, type: "kyc" })}
                        data-testid={`button-review-kyc-${task.id}`}
                        className="flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        Review
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}

            {activeTab === "gold" && displayGoldTasks.map((task) => (
              <Card key={task.id} className="hover-elevate">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold">{task.customerName}</h4>
                      <p className="text-sm text-muted-foreground">ID: {task.id}</p>
                    </div>
                    <StatusBadge status={task.status} />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-4">
                      <Badge variant="outline">{task.goldWeight}g</Badge>
                      <Badge variant="outline">{task.goldPurity}% purity</Badge>
                    </div>
                    <p className="text-sm">
                      <span className="text-muted-foreground">Loan Amount: </span>
                      <span className="font-semibold font-mono">{formatCurrency(task.loanAmount)}</span>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Submitted: {task.submittedDate}
                    </p>
                  </div>

                  {task.status === "pending" && (
                    <div className="flex gap-2 mt-4">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setSelectedTask({ ...task, type: "gold" })}
                        data-testid={`button-review-gold-${task.id}`}
                        className="flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        Review
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Verification Panel */}
        {selectedTask && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Verification Panel</h2>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {selectedTask.type === "kyc" ? <Shield className="w-5 h-5" /> : <Coins className="w-5 h-5" />}
                  {selectedTask.type === "kyc" ? "KYC Document" : "Gold Details"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold">Customer: {selectedTask.customerName}</p>
                    <p className="text-sm text-muted-foreground">ID: {selectedTask.id}</p>
                  </div>
                  
                  {selectedTask.type === "kyc" ? (
                    <div className="space-y-2">
                      <p><span className="text-muted-foreground">Document Type:</span> {selectedTask.documentType}</p>
                      <div className="p-4 border rounded-lg bg-muted/50">
                        <p className="text-sm text-center text-muted-foreground">
                          Document preview would appear here
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Gold Weight</p>
                          <p className="font-semibold">{selectedTask.goldWeight}g</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Purity</p>
                          <p className="font-semibold">{selectedTask.goldPurity}%</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Requested Loan Amount</p>
                        <p className="font-semibold font-mono">{formatCurrency(selectedTask.loanAmount)}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Verification Notes</label>
                    <Textarea
                      placeholder="Add verification notes or rejection reason..."
                      value={verificationReason}
                      onChange={(e) => setVerificationReason(e.target.value)}
                      data-testid="textarea-verification-reason"
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleVerify(selectedTask.id, selectedTask.type, "verified")}
                      data-testid="button-verify-approve"
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      onClick={() => handleVerify(selectedTask.id, selectedTask.type, "rejected")}
                      data-testid="button-verify-reject"
                      variant="destructive"
                      className="flex-1"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}