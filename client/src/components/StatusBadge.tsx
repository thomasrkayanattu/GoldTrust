import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, XCircle, AlertTriangle, CreditCard } from "lucide-react";

interface StatusBadgeProps {
  status: "pending" | "verified" | "approved" | "sanctioned" | "rejected" | "overdue" | "paid";
  size?: "sm" | "md" | "lg";
}

export function StatusBadge({ status, size = "md" }: StatusBadgeProps) {
  const config = {
    pending: {
      icon: Clock,
      label: "Pending",
      className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
    },
    verified: {
      icon: CheckCircle,
      label: "Verified",
      className: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
    },
    approved: {
      icon: CheckCircle,
      label: "Approved",
      className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    },
    sanctioned: {
      icon: CreditCard,
      label: "Sanctioned",
      className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200"
    },
    rejected: {
      icon: XCircle,
      label: "Rejected",
      className: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
    },
    overdue: {
      icon: AlertTriangle,
      label: "Overdue",
      className: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
    },
    paid: {
      icon: CheckCircle,
      label: "Paid",
      className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    }
  };

  const { icon: Icon, label, className } = config[status];

  return (
    <Badge 
      className={`${className} flex items-center gap-1`}
      data-testid={`badge-status-${status}`}
    >
      <Icon className={`${size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} />
      {label}
    </Badge>
  );
}