import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Shield,
  Search,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Settings,
  HelpCircle,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const navItems = [
  { title: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { title: "Threat Detection", path: "/threats", icon: Shield },
  { title: "Vulnerability Scan", path: "/scan", icon: Search },
  { title: "Incident Response", path: "/incidents", icon: AlertTriangle },
];

const bottomItems = [
  { title: "Settings", path: "/settings", icon: Settings },
  { title: "Help", path: "/help", icon: HelpCircle },
];

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`relative flex flex-col border-r border-border bg-sidebar transition-all duration-300 ease-in-out ${
        collapsed ? "w-[72px]" : "w-[220px]"
      }`}
    >
      {/* Logo */}
      <div className="flex h-[72px] items-center gap-3 px-5">
        <Logo size="sm" />
        {!collapsed && (
          <h1 className="text-xl lg:text-3xl font-extrabold tracking-wide text-white">
            Threat<span className="text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.7)]">X</span>
          </h1>
        )}
      </div>

      {/* Main Nav */}
      <nav className="mt-4 flex-1 space-y-1 px-3">
        <p className={`mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground ${collapsed ? "hidden" : ""}`}>
          Menu
        </p>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                isActive
                  ? "bg-primary/10 text-primary border border-primary/25 shadow-[0_0_10px_-2px_hsl(82_85%_55%/0.3)] text-glow-lime"
                  : "text-sidebar-foreground hover:bg-white/[0.05] hover:text-foreground"
              } ${collapsed ? "justify-center" : ""}`
            }
          >
            <item.icon className="h-[18px] w-[18px] shrink-0" />
            {!collapsed && <span>{item.title}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Nav */}
      <div className="space-y-1 border-t border-border px-3 py-3">
        {bottomItems.map((item) => (
          <Link
            key={item.title}
            to={item.path}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <item.icon className="h-[18px] w-[18px] shrink-0" />
            {!collapsed && <span>{item.title}</span>}
          </Link>
        ))}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-[72px] flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-lg transition-all duration-200 hover:text-foreground hover:border-primary/30 hover:scale-110"
      >
        {collapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
      </button>
    </aside>
  );
}
