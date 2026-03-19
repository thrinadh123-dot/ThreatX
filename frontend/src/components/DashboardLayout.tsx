import { ReactNode } from "react";
import { AppSidebar } from "./AppSidebar";
import { TopNavbar } from "./TopNavbar";

interface DashboardLayoutProps {
  children: ReactNode;
  onRefresh?: () => void;
  loading?: boolean;
}

export function DashboardLayout({ children, onRefresh, loading }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <AppSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopNavbar onRefresh={onRefresh} loading={loading} />
        <main
          className="flex-1 overflow-auto p-6"
          style={{
            background: `
              radial-gradient(ellipse at 15% 25%, rgba(59,130,246,0.07) 0%, transparent 45%),
              radial-gradient(ellipse at 85% 75%, rgba(34,197,94,0.05) 0%, transparent 45%),
              hsl(var(--background))
            `,
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
