import { LoanStatusCard } from '../LoanStatusCard';

export default function LoanStatusCardExample() {
  const sampleLoans = [
    {
      id: "LN001",
      amount: 250000,
      goldWeight: 50,
      goldPurity: 22,
      status: "verified" as const,
      appliedDate: "2024-01-15",
      eligibleAmount: 275000
    },
    {
      id: "LN002", 
      amount: 500000,
      goldWeight: 100,
      goldPurity: 24,
      status: "sanctioned" as const,
      appliedDate: "2024-01-10",
      eligibleAmount: 550000
    }
  ];

  const handleViewDetails = (loanId: string) => {
    console.log('View loan details:', loanId);
  };

  return (
    <div className="p-8 bg-background">
      <div className="max-w-4xl mx-auto space-y-6">
        <h2 className="text-2xl font-bold text-foreground">Loan Applications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sampleLoans.map((loan) => (
            <LoanStatusCard 
              key={loan.id} 
              loan={loan} 
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>
      </div>
    </div>
  );
}