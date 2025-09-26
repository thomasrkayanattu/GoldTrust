import { EMICard } from '../EMICard';

export default function EMICardExample() {
  const sampleEMIs = [
    {
      id: "EMI001",
      loanId: "LN001",
      amount: 12500,
      dueDate: "2024-01-25",
      status: "pending" as const,
      emiNumber: 3,
      totalEmis: 24,
      remainingAmount: 275000
    },
    {
      id: "EMI002",
      loanId: "LN002", 
      amount: 25000,
      dueDate: "2024-01-20",
      status: "overdue" as const,
      emiNumber: 8,
      totalEmis: 36,
      remainingAmount: 650000
    },
    {
      id: "EMI003",
      loanId: "LN003",
      amount: 8500,
      dueDate: "2024-01-15",
      status: "paid" as const,
      emiNumber: 12,
      totalEmis: 18,
      remainingAmount: 51000
    }
  ];

  const handlePayEMI = (emiId: string) => {
    console.log('Pay EMI:', emiId);
  };

  return (
    <div className="p-8 bg-background">
      <div className="max-w-4xl mx-auto space-y-6">
        <h2 className="text-2xl font-bold text-foreground">EMI Tracker</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleEMIs.map((emi) => (
            <EMICard 
              key={emi.id} 
              emi={emi} 
              onPayEMI={handlePayEMI}
            />
          ))}
        </div>
      </div>
    </div>
  );
}