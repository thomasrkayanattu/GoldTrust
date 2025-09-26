import { AdminDashboard } from '../AdminDashboard';

export default function AdminDashboardExample() {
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
    <div className="min-h-screen bg-background">
      <AdminDashboard 
        onApproveLoan={handleApproveLoan}
        onRejectLoan={handleRejectLoan}
        onSanctionLoan={handleSanctionLoan}
      />
    </div>
  );
}