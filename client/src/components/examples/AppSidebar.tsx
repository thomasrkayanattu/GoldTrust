import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from '../AppSidebar';
import { ThemeToggle } from '../ThemeToggle';

export default function AppSidebarExample() {
  const handleLogout = () => {
    console.log('Logout clicked');
  };

  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <div className="min-h-screen">
      <SidebarProvider style={style as React.CSSProperties}>
        <div className="flex h-screen w-full">
          <AppSidebar 
            userRole="customer"
            userName="John Doe"
            goldBalance={125.5}
            currentGoldPrice={6500}
            onLogout={handleLogout}
          />
          <div className="flex flex-col flex-1">
            <header className="flex items-center justify-between p-4 border-b">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <ThemeToggle />
            </header>
            <main className="flex-1 overflow-hidden p-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4">Sidebar Example</h2>
                <p className="text-muted-foreground">
                  This demonstrates the sidebar with customer role. 
                  Try switching the theme and collapsing the sidebar.
                </p>
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
}