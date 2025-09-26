import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  LayoutDashboard, 
  Shield, 
  CreditCard, 
  Wallet, 
  FileText, 
  Users, 
  Crown, 
  Coins,
  Settings,
  LogOut,
  TrendingUp
} from "lucide-react";
import { Link } from "wouter";

interface AppSidebarProps {
  userRole?: "customer" | "staff" | "admin";
  userName?: string;
  goldBalance?: number;
  currentGoldPrice?: number;
  onLogout?: () => void;
}

export function AppSidebar({ 
  userRole = "customer",
  userName = "John Doe",
  goldBalance = 125.5,
  currentGoldPrice = 6500,
  onLogout
}: AppSidebarProps) {
  const [activeItem, setActiveItem] = useState("dashboard");

  const customerMenuItems = [
    {
      id: "dashboard",
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      id: "wallet",
      title: "Gold Wallet",
      url: "/wallet", 
      icon: Wallet,
    },
    {
      id: "loans",
      title: "My Loans",
      url: "/loans",
      icon: FileText,
    },
    {
      id: "emis",
      title: "EMI Payments",
      url: "/emis",
      icon: CreditCard,
    },
    {
      id: "kyc",
      title: "KYC Status",
      url: "/kyc",
      icon: Shield,
    },
  ];

  const staffMenuItems = [
    {
      id: "dashboard",
      title: "Dashboard",
      url: "/staff/dashboard",
      icon: LayoutDashboard,
    },
    {
      id: "kyc-verification",
      title: "KYC Verification",
      url: "/staff/kyc",
      icon: Shield,
    },
    {
      id: "gold-verification",
      title: "Gold Verification",
      url: "/staff/gold",
      icon: Coins,
    },
    {
      id: "customers",
      title: "Customers",
      url: "/staff/customers",
      icon: Users,
    },
  ];

  const adminMenuItems = [
    {
      id: "dashboard",
      title: "Dashboard", 
      url: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      id: "loan-approvals",
      title: "Loan Approvals",
      url: "/admin/loans",
      icon: FileText,
    },
    {
      id: "user-management",
      title: "User Management",
      url: "/admin/users",
      icon: Users,
    },
    {
      id: "reports",
      title: "Reports & Analytics",
      url: "/admin/reports",
      icon: TrendingUp,
    },
    {
      id: "system-settings",
      title: "System Settings",
      url: "/admin/settings",
      icon: Settings,
    },
  ];

  const getMenuItems = () => {
    switch (userRole) {
      case "staff":
        return staffMenuItems;
      case "admin":
        return adminMenuItems;
      default:
        return customerMenuItems;
    }
  };

  const getRoleIcon = () => {
    switch (userRole) {
      case "staff":
        return Users;
      case "admin":
        return Crown;
      default:
        return Shield;
    }
  };

  const getRoleColor = () => {
    switch (userRole) {
      case "staff":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "admin":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      default:
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const RoleIcon = getRoleIcon();

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-3 p-4">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Coins className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-sidebar-foreground">GoldFinance</h2>
            <p className="text-xs text-sidebar-foreground/70">Finance Management</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {getMenuItems().map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={activeItem === item.id}
                    onClick={() => setActiveItem(item.id)}
                    data-testid={`sidebar-${item.id}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {userRole === "customer" && (
          <SidebarGroup>
            <SidebarGroupLabel>Portfolio</SidebarGroupLabel>
            <SidebarGroupContent>
              <div className="p-4 space-y-4">
                <div className="bg-sidebar-accent/50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-sidebar-foreground/70">Gold Balance</span>
                    <Wallet className="w-4 h-4 text-primary" />
                  </div>
                  <p className="font-bold text-sidebar-foreground">{goldBalance}g</p>
                  <p className="text-xs text-sidebar-foreground/70">
                    ≈ {formatCurrency(goldBalance * currentGoldPrice)}
                  </p>
                </div>
                
                <div className="bg-primary/10 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-primary">Gold Price Today</span>
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  </div>
                  <p className="font-bold text-primary">{formatCurrency(currentGoldPrice)}/g</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-xs text-green-600">↑ 2.5%</span>
                  </div>
                </div>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <div className="p-4 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-sidebar-accent rounded-full flex items-center justify-center">
              <RoleIcon className="w-4 h-4 text-sidebar-accent-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {userName}
              </p>
              <Badge className={`text-xs ${getRoleColor()}`}>
                {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
              </Badge>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              data-testid="sidebar-settings"
            >
              <Settings className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={onLogout}
              data-testid="sidebar-logout"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}