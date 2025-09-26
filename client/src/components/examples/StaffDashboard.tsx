import { StaffDashboard } from '../StaffDashboard';

export default function StaffDashboardExample() {
  const handleVerifyKYC = (taskId: string, status: "verified" | "rejected", reason?: string) => {
    console.log('KYC verification:', { taskId, status, reason });
  };

  const handleVerifyGold = (taskId: string, status: "verified" | "rejected", reason?: string) => {
    console.log('Gold verification:', { taskId, status, reason });
  };

  return (
    <div className="min-h-screen bg-background">
      <StaffDashboard 
        onVerifyKYC={handleVerifyKYC}
        onVerifyGold={handleVerifyGold}
      />
    </div>
  );
}