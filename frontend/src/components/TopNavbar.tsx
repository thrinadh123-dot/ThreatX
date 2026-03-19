import { useState } from "react";
import { format } from "date-fns";
import { RefreshCw, User, Calendar, Bell, ChevronDown, LogOut, Settings, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarWidget } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useDashboard } from "@/contexts/DashboardContext";
import { useAuth } from "@/contexts/AuthContext";
import { appList, mockNotifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface TopNavbarProps {
  onRefresh?: () => void;
  loading?: boolean;
}

export function TopNavbar({ onRefresh }: TopNavbarProps) {
  const { settings, selectedDate, setSelectedDate, selectedApp, setSelectedApp, refreshData, loading, scanStatus } = useDashboard();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [refreshing, setRefreshing] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);

  const popoverBlack =
    "border border-white/10 bg-black/80 backdrop-blur-md rounded-xl shadow-xl animate-in fade-in slide-in-from-top-2 duration-200";

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleRefresh = async () => {
    setRefreshing(true);
    onRefresh?.();
    try {
      await refreshData();
      if (settings.inAppNotifications) toast.success("Dashboard data refreshed");
    } catch {
      if (settings.inAppNotifications) toast.error("Refresh failed");
    } finally {
      setRefreshing(false);
    }
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    if (settings.inAppNotifications) toast.info("All notifications marked as read");
  };

  const notifTypeColor = (type: string) => {
    switch (type) {
      case "alert": return "bg-destructive/15 text-destructive";
      case "success": return "bg-success/15 text-success";
      default: return "bg-primary/15 text-primary";
    }
  };

  return (
    <header
      className="relative flex h-[72px] items-center px-6 border-b border-border"
      style={{
        background: "rgba(2, 6, 23, 0.7)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
      }}
    >
      {/* LEFT COMPONENT */}
      <div className="flex items-center gap-2">
        {/* Left intentionally empty or reserved for future logo */}
      </div>

      {/* CENTER COMPONENT (PINPOINT ABSOLUTE CENTER) */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-3 pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <h1 className="text-lg font-semibold text-white tracking-wide whitespace-nowrap">
            Threat<span className="text-[#22D3B6] drop-shadow-[0_0_8px_rgba(34,211,182,0.4)]">X</span> SOC Dashboard
          </h1>
          <span
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${scanStatus === "scanning"
              ? "border-amber-500/20 bg-amber-500/10 text-amber-500"
              : "border-primary/20 bg-primary/5 text-primary text-glow-lime"
              }`}
            title={scanStatus === "scanning" ? "System Monitoring Active" : "System Live"}
          >
            <span className={`live-dot ${scanStatus === "scanning" ? "amber bg-amber-500" : "bg-primary"}`} />
            {scanStatus === "scanning" ? "ACTIVE" : "LIVE"}
          </span>
        </div>
      </div>

      {/* RIGHT COMPONENT */}
      <div className="ml-auto flex items-center gap-2">
        {/* Date Picker */}
        <Popover>
          <PopoverTrigger asChild>
            <button className="flex items-center gap-2 rounded-xl border border-border bg-accent/50 px-3.5 py-2 text-[13px] text-muted-foreground transition-all duration-200 hover:border-primary/20 hover:text-foreground hover:brightness-110">
              <Calendar className="h-3.5 w-3.5" />
              <span>{format(selectedDate, "MMM dd, yyyy")}</span>
              <ChevronDown className="h-3 w-3 opacity-50" />
            </button>
          </PopoverTrigger>
          <PopoverContent className={`w-auto p-0 ${popoverBlack}`} align="end">
            <CalendarWidget
              mode="single"
              selected={selectedDate}
              onSelect={(d) => {
                if (d) {
                  setSelectedDate(d);
                  if (settings.inAppNotifications) toast.info(`Filtering data for ${format(d, "MMM dd, yyyy")}`);
                }
              }}
              className={cn("p-3 pointer-events-auto")}
            />
          </PopoverContent>
        </Popover>

        {/* App Filter */}
        <Popover>
          <PopoverTrigger asChild>
            <button className="flex items-center gap-2 rounded-xl border border-border bg-accent/50 px-3.5 py-2 text-[13px] text-muted-foreground transition-all duration-200 hover:border-primary/20 hover:text-foreground hover:brightness-110">
              <span>{selectedApp}</span>
              <ChevronDown className="h-3 w-3 opacity-50" />
            </button>
          </PopoverTrigger>
          <PopoverContent className={`w-48 p-1 ${popoverBlack}`} align="end">
            {appList.map((app) => (
              <button
                key={app}
                onClick={() => {
                  setSelectedApp(app);
                  if (settings.inAppNotifications) toast.info(`Filtering: ${app}`);
                }}
                className={`w-full rounded-lg px-3 py-2 text-left text-[13px] transition-colors ${selectedApp === app
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
              >
                {app}
              </button>
            ))}
          </PopoverContent>
        </Popover>

        {/* Refresh */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleRefresh}
          disabled={refreshing}
          className="h-9 w-9 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
        </Button>

        {/* Notifications */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-destructive-foreground">
                  {unreadCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className={`w-80 p-0 ${popoverBlack}`} align="end">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <p className="text-sm font-semibold text-white">Notifications</p>
              {unreadCount > 0 && (
                <button onClick={markAllRead} className="text-[11px] text-primary hover:underline">
                  Mark all read
                </button>
              )}
            </div>
            <div className="max-h-72 overflow-y-auto">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`flex gap-3 border-b border-white/10 px-4 py-3 transition-colors hover:bg-white/5 ${!n.read ? "bg-white/5" : ""
                    }`}
                >
                  <div className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${!n.read ? "bg-primary" : "bg-transparent"}`} />
                  <div className="flex-1 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <p className="text-[12px] font-semibold text-white">{n.title}</p>
                      <span className={`rounded px-1.5 py-0.5 text-[9px] font-semibold uppercase ${notifTypeColor(n.type)}`}>
                        {n.type}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400">{n.message}</p>
                    <p className="text-[10px] text-gray-500">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {/* Profile */}
        <Popover>
          <PopoverTrigger asChild>
            <button className="ml-1 flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-accent transition-all duration-200 hover:border-primary/20">
              <User className="h-4 w-4 text-muted-foreground" />
            </button>
          </PopoverTrigger>
          <PopoverContent
            className={`${popoverBlack} w-72 p-4`}
            align="end"
          >
            <div className="mb-3">
              <p className="text-base font-semibold text-white">{user?.name ?? "Operator"}</p>
              <p className="text-sm text-gray-400">{user?.email ?? "admin@threatx.io"}</p>
            </div>

            <hr className="my-3 border-white/10" />

            {/* Menu */}
            <div className="flex flex-col gap-2">
              <button
                onClick={() => navigate("/profile")}
                className="flex w-full items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition"
              >
                <UserCircle className="h-4 w-4" />
                Profile
              </button>

              <button
                onClick={() => navigate("/settings")}
                className="flex w-full items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition"
              >
                <Settings className="h-4 w-4" />
                Settings
              </button>

              <button
                onClick={logout}
                className="flex w-full items-center gap-3 px-3 py-2 rounded-lg text-red-400 hover:bg-red-500/10 transition"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
