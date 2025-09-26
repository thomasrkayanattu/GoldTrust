import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Components
import { LoginForm } from "@/components/LoginForm";
import { AppSidebar } from "@/components/AppSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CustomerDashboard } from "@/components/CustomerDashboard";
import { StaffDashboard } from "@/components/StaffDashboard";
import { AdminDashboard } from "@/components/AdminDashboard";
import { GoldWallet } from "@/components/GoldWallet";
import { KYCUpload } from "@/components/KYCUpload";
import NotFound from "@/pages/not-found";

interface User {
  id: string;
  name: string;
  role: "customer" | "staff" | "admin";
  goldBalance: number;
  email?: string;
  phone?: string;
  password?: string;
}

function Router({ user, onLogout }: { user: User | null; onLogout: () => void }) {
  const [location, navigate] = useLocation();

  if (!user) {
    return <Route path="/" component={() => <LoginPage onLogin={(user) => window.location.reload()} />} />;
  }

  return (
    <Switch>
      <Route path="/" component={() => <DashboardPage user={user} />} />
      <Route path="/dashboard" component={() => <DashboardPage user={user} />} />
      <Route path="/wallet" component={() => <WalletPage />} />
      <Route path="/loans" component={() => <div className="p-6"><h1 className="text-2xl font-bold">My Loans</h1><p className="text-muted-foreground">Loan management interface coming soon...</p></div>} />
      <Route path="/emis" component={() => <div className="p-6"><h1 className="text-2xl font-bold">EMI Payments</h1><p className="text-muted-foreground">EMI tracking interface coming soon...</p></div>} />
      <Route path="/kyc" component={() => <KYCPage />} />
      <Route path="/staff/dashboard" component={() => <StaffDashboardPage />} />
      <Route path="/admin/dashboard" component={() => <AdminDashboardPage />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function LoginPage({ onLogin }: { onLogin: (user: User) => void }) {
  const [, navigate] = useLocation();

  const handleLogin = (credentials: { username: string; password: string; role: string }) => {
    // Check if user exists in localStorage
    const existingUsers = JSON.parse(localStorage.getItem('goldFinanceUsers') || '[]');
    const existingUser = existingUsers.find((user: any) => 
      user.name === credentials.username && 
      user.role === credentials.role &&
      user.password === credentials.password // Simple password validation
    );

    if (existingUser) {
      // Store current user session
      localStorage.setItem('goldFinanceUser', JSON.stringify(existingUser));
      onLogin(existingUser);
      navigate('/dashboard');
    } else {
      // For demo purposes, allow demo credentials
      if ((credentials.username.toLowerCase() === credentials.role || 
           credentials.username.toLowerCase() === 'demo') &&
          credentials.password === 'demo123') {
        const mockUser: User = {
          id: `user_${Date.now()}`,
          name: credentials.username,
          role: credentials.role as "customer" | "staff" | "admin",
          goldBalance: 0, // Demo users also start with empty gold wallet
          password: 'demo123'
        };
        
        localStorage.setItem('goldFinanceUser', JSON.stringify(mockUser));
        onLogin(mockUser);
        navigate('/dashboard');
      } else {
        alert('Invalid credentials. Please check your username, password, and role, or register for a new account.');
      }
    }
  };

  const handleRegister = async (userData: any) => {
    try {
      // Get existing users from localStorage
      const existingUsers = JSON.parse(localStorage.getItem('goldFinanceUsers') || '[]');
      
      // Check if user already exists
      const userExists = existingUsers.find((user: any) => 
        user.email === userData.email || user.name === userData.name
      );

      if (userExists) {
        alert('User with this email or name already exists. Please use different credentials.');
        return;
      }

      // Create new user with empty portfolio
      const newUser: User = {
        id: `user_${Date.now()}`,
        name: userData.name,
        role: userData.role,
        goldBalance: 0, // New customers start with empty gold wallet
        email: userData.email,
        phone: userData.phone,
        password: userData.password // Store password for authentication
      };

      // Add to users array
      existingUsers.push(newUser);
      localStorage.setItem('goldFinanceUsers', JSON.stringify(existingUsers));

      // Set current user session
      localStorage.setItem('goldFinanceUser', JSON.stringify(newUser));
      
      console.log('User registered successfully:', {
        name: newUser.name,
        email: userData.email,
        role: newUser.role
      });

      onLogin(newUser);
      navigate('/dashboard');
    } catch (error) {
      console.error('Registration error:', error);
      alert('Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <LoginForm onLogin={handleLogin} onRegister={handleRegister} />
    </div>
  );
}

function DashboardPage({ user }: { user: User }) {
  const handleApplyLoan = () => {
    console.log('Navigate to loan application');
  };

  const handleUploadKYC = () => {
    console.log('Navigate to KYC upload');
  };

  const handleVerifyKYC = (taskId: string, status: "verified" | "rejected", reason?: string) => {
    console.log('KYC verification:', { taskId, status, reason });
  };

  const handleVerifyGold = (taskId: string, status: "verified" | "rejected", reason?: string) => {
    console.log('Gold verification:', { taskId, status, reason });
  };

  const handleApproveLoan = (loanId: string) => {
    console.log('Approve loan:', loanId);
  };

  const handleRejectLoan = (loanId: string) => {
    console.log('Reject loan:', loanId);
  };

  const handleSanctionLoan = (loanId: string) => {
    console.log('Sanction loan:', loanId);
  };

  switch (user.role) {
    case "staff":
      return (
        <StaffDashboard 
          onVerifyKYC={handleVerifyKYC}
          onVerifyGold={handleVerifyGold}
        />
      );
    case "admin":
      return (
        <AdminDashboard 
          onApproveLoan={handleApproveLoan}
          onRejectLoan={handleRejectLoan}
          onSanctionLoan={handleSanctionLoan}
        />
      );
    default:
      return (
        <CustomerDashboard 
          user={{
            name: user.name,
            kycStatus: "pending", // New customers start with pending KYC
            goldBalance: user.goldBalance,
            totalLoans: 0, // New customers start with no loans
            activeEmis: 0  // New customers start with no EMIs
          }}
          loans={[]} // Empty loans array for new customers
          emis={[]}  // Empty EMIs array for new customers
          onApplyLoan={handleApplyLoan}
          onUploadKYC={handleUploadKYC}
        />
      );
  }
}

function WalletPage() {
  const handleBuyGold = (amount: number) => {
    console.log('Buy gold:', amount);
  };

  const handleSellGold = (grams: number) => {
    console.log('Sell gold:', grams);
  };

  return (
    <div className="p-6">
      <GoldWallet 
        balance={125.5}
        currentGoldPrice={6500}
        onBuyGold={handleBuyGold}
        onSellGold={handleSellGold}
      />
    </div>
  );
}

function KYCPage() {
  const handleDocumentUpload = (documentType: string, file: File) => {
    console.log('Document uploaded:', { documentType, fileName: file.name });
  };

  const handleSubmitKYC = () => {
    console.log('KYC submitted for verification');
  };

  return (
    <div className="p-6">
      <KYCUpload 
        onDocumentUpload={handleDocumentUpload}
        onSubmitKYC={handleSubmitKYC}
      />
    </div>
  );
}

function StaffDashboardPage() {
  const handleVerifyKYC = (taskId: string, status: "verified" | "rejected", reason?: string) => {
    console.log('KYC verification:', { taskId, status, reason });
  };

  const handleVerifyGold = (taskId: string, status: "verified" | "rejected", reason?: string) => {
    console.log('Gold verification:', { taskId, status, reason });
  };

  return (
    <StaffDashboard 
      onVerifyKYC={handleVerifyKYC}
      onVerifyGold={handleVerifyGold}
    />
  );
}

function AdminDashboardPage() {
  const handleApproveLoan = (loanId: string) => {
    console.log('Approve loan:', loanId);
  };

  const handleRejectLoan = (loanId: string) => {
    console.log('Reject loan:', loanId);
  };

  const handleSanctionLoan = (loanId: string) => {
    console.log('Sanction loan:', loanId);
  };

  return (
    <AdminDashboard 
      onApproveLoan={handleApproveLoan}
      onRejectLoan={handleRejectLoan}
      onSanctionLoan={handleSanctionLoan}
    />
  );
}

function App() {
  // Check for existing user session
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('goldFinanceUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem('goldFinanceUser');
    setUser(null);
    window.location.href = '/';
  };

  // If not logged in, show login page
  if (!user) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <div className="min-h-screen bg-background">
            <Router user={user} onLogout={handleLogout} />
          </div>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  // Show main app with sidebar
  const sidebarStyle = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={sidebarStyle as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <AppSidebar 
              userRole={user.role}
              userName={user.name}
              goldBalance={user.goldBalance}
              currentGoldPrice={6500}
              onLogout={handleLogout}
            />
            <div className="flex flex-col flex-1">
              <header className="flex items-center justify-between p-4 border-b bg-background">
                <SidebarTrigger data-testid="button-sidebar-toggle" />
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">
                    Welcome, {user.name}
                  </span>
                  <ThemeToggle />
                </div>
              </header>
              <main className="flex-1 overflow-auto bg-background">
                <Router user={user} onLogout={handleLogout} />
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;