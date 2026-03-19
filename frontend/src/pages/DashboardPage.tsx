import { useState, useCallback, useMemo } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { StatCard } from "@/components/StatCard";
import { LogDetailModal } from "@/components/LogDetailModal";
import { FileText, ShieldAlert, Flame, Ban } from "lucide-react";
import { attackDistribution, activityTimeline } from "@/lib/mock-data";
import { useDashboard } from "@/contexts/DashboardContext";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, Cell,
} from "recharts";

// Semantic: red=critical, amber=warning, green=safe, blue=info
const CHART_COLORS: Record<string, string> = {
  SQLi:       "#F87171", // red     — SQL Injection is critical
  XSS:        "#FBBF24", // amber   — XSS is warning
  Bruteforce: "#4ADE80", // green   — brute force (monitored)
  DDoS:       "#60A5FA", // blue    — DDoS is informational load
};

const chartTooltipStyle = {
  background: "hsl(220 20% 7%)",
  border: "1px solid hsl(220 15% 16%)",
  borderRadius: "12px",
  color: "hsl(210 20% 92%)",
  fontSize: "12px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
};

export default function DashboardPage() {
  const {
    refreshKey,
    refreshData,
    loading,
    logs,
    stats,
    selectedApp,
    attackDistributionData,
    activityTimelineData,
  } = useDashboard();
  const [selectedLog, setSelectedLog] = useState<
    import("@/lib/mock-data").LogEntry | null
  >(null);

  const filteredLogs = useMemo(() => {
    if (selectedApp === "All Apps") return logs;
    return logs.filter((l) => l.app === selectedApp);
  }, [logs, selectedApp]);

  const threatColor = (type: string) => {
    switch (type) {
      case "SQLi": return "text-destructive";
      case "XSS": return "text-warning";
      case "Bruteforce": return "text-success";
      case "DDoS": return "text-primary";
      default: return "text-muted-foreground";
    }
  };

  const severityColor = (sev: string) => {
    switch (sev) {
      case "Critical": return "bg-destructive/15 text-destructive";
      case "High": return "bg-warning/15 text-warning";
      case "Medium": return "bg-primary/15 text-primary";
      default: return "bg-muted text-muted-foreground";
    }
  };

  // Wire triggerRefresh to the real refreshData that calls the API
  const handleRefresh = useCallback(() => {
    refreshData();
  }, [refreshData]);

  return (
    <DashboardLayout onRefresh={handleRefresh} loading={loading}>
      <div key={refreshKey} className="space-y-8 animate-slide-up">
        {/* Stats Row */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
            <StatCard title="Total Logs" value={stats.totalLogs} icon={FileText} trend="12% from yesterday" trendUp />
          </div>
          <div className="transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
            <StatCard title="Total Attacks" value={stats.totalAttacks} icon={ShieldAlert} trend="8% from yesterday" trendUp variant="danger" />
          </div>
          <div className="transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
            <StatCard title="Active Threats" value={stats.activeThreats} icon={Flame} trend="3 new" trendUp={false} variant="warning" />
          </div>
          <div className="transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
            <StatCard title="Blocked IPs" value={stats.blockedIPs} icon={Ban} trend="15 today" trendUp variant="success" />
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="card-glass col-span-1 rounded-2xl p-6 lg:col-span-2 bg-gradient-to-b from-white/[0.04] to-transparent border border-white/[0.06]">
            <h3 className="section-title mb-6">Attack Distribution</h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attackDistributionData} barCategoryGap="25%">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                  <XAxis dataKey="name" stroke="hsl(215 12% 35%)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(215 12% 35%)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={chartTooltipStyle} cursor={{ fill: "rgba(255,255,255,0.02)" }} />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]} fillOpacity={0.8}>
                    {attackDistributionData.map((entry, i) => (
                      <Cell key={i} fill={CHART_COLORS[entry.name] || entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-glass rounded-2xl p-6 bg-gradient-to-b from-white/[0.04] to-transparent border border-white/[0.06]">
            <h3 className="section-title mb-6">Activity Timeline</h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activityTimelineData}>
                  <defs>
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#A3E635" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#A3E635" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                  <XAxis dataKey="time" stroke="hsl(215 12% 35%)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(215 12% 35%)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Area type="monotone" dataKey="attacks" stroke="#A3E635" fill="url(#areaGradient)" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: "#A3E635", stroke: "hsl(220 20% 4%)", strokeWidth: 2 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Logs */}
        <div className="card-glass rounded-2xl p-6 bg-gradient-to-b from-white/[0.04] to-transparent border border-white/[0.06]">
          <h3 className="section-title mb-6">Recent Logs</h3>
          {filteredLogs.length === 0 ? (
            <p className="py-12 text-center text-muted-foreground">No logs found for the selected filter.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="pb-3 pr-4 text-[12px] font-semibold uppercase tracking-[1px] text-muted-foreground">IP Address</th>
                    <th className="pb-3 pr-4 text-[12px] font-semibold uppercase tracking-[1px] text-muted-foreground">Attack Type</th>
                    <th className="pb-3 pr-4 text-[12px] font-semibold uppercase tracking-[1px] text-muted-foreground">Payload</th>
                    <th className="pb-3 pr-4 text-[12px] font-semibold uppercase tracking-[1px] text-muted-foreground">Severity</th>
                    <th className="pb-3 pr-4 text-[12px] font-semibold uppercase tracking-[1px] text-muted-foreground">Time</th>
                    <th className="pb-3 text-[12px] font-semibold uppercase tracking-[1px] text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLogs.slice(0, 6).map((log) => (
                    <tr
                      key={log.id}
                      onClick={() => setSelectedLog(log)}
                      className="cursor-pointer border-b border-border/30 transition-all duration-200 hover:bg-[rgba(255,255,255,0.03)]"
                    >
                      <td className="py-4 pr-4 font-mono text-[13px] text-foreground">{log.ip}</td>
                      <td className={`py-4 pr-4 text-[13px] font-semibold ${threatColor(log.attackType)}`}>{log.attackType}</td>
                      <td className="max-w-[200px] truncate py-4 pr-4 font-mono text-[11px] text-muted-foreground">{log.payload}</td>
                      <td className="py-4 pr-4">
                        <span className={`inline-flex rounded-lg px-2.5 py-1 text-[11px] font-semibold ${severityColor(log.severity)}`}>{log.severity}</span>
                      </td>
                      <td className="py-4 pr-4 text-[13px] text-muted-foreground">{new Date(log.timestamp).toLocaleTimeString()}</td>
                      <td className="py-4 text-[13px] text-muted-foreground">{log.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <LogDetailModal log={selectedLog} open={!!selectedLog} onOpenChange={(open) => !open && setSelectedLog(null)} />
    </DashboardLayout>
  );
}
