import { StatusBadge } from '../StatusBadge';

export default function StatusBadgeExample() {
  const statuses = [
    "pending", "verified", "approved", "sanctioned", "rejected", "overdue", "paid"
  ] as const;

  return (
    <div className="p-8 bg-background">
      <div className="max-w-2xl mx-auto space-y-6">
        <h2 className="text-2xl font-bold text-foreground">Status Badges</h2>
        <div className="flex flex-wrap gap-4">
          {statuses.map((status) => (
            <StatusBadge key={status} status={status} />
          ))}
        </div>
      </div>
    </div>
  );
}