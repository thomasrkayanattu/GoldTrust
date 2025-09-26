import { CustomerDashboard } from '../CustomerDashboard';

export default function CustomerDashboardExample() {
  const handleApplyLoan = () => {
    console.log('Apply for loan clicked');
  };

  const handleUploadKYC = () => {
    console.log('Upload KYC clicked');
  };

  return (
    <div className="min-h-screen bg-background">
      <CustomerDashboard 
        onApplyLoan={handleApplyLoan}
        onUploadKYC={handleUploadKYC}
      />
    </div>
  );
}