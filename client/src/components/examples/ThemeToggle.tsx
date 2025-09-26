import { ThemeToggle } from '../ThemeToggle';

export default function ThemeToggleExample() {
  return (
    <div className="p-8 flex items-center justify-center min-h-screen bg-background">
      <div className="flex items-center gap-4">
        <span className="text-foreground">Theme Toggle:</span>
        <ThemeToggle />
      </div>
    </div>
  );
}