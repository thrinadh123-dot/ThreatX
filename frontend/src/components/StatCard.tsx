import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  variant?: "default" | "danger" | "warning" | "success";
}

const variantConfig = {
  default: {
    icon: "text-primary",
    bg: "bg-primary/8",
    glow: "shadow-[0_0_20px_-4px_hsl(82_85%_55%/0.2)]",
  },
  danger: {
    icon: "text-destructive",
    bg: "bg-destructive/8",
    glow: "shadow-[0_0_20px_-4px_hsl(0_72%_55%/0.2)]",
  },
  warning: {
    icon: "text-warning",
    bg: "bg-warning/8",
    glow: "shadow-[0_0_20px_-4px_hsl(38_92%_60%/0.2)]",
  },
  success: {
    icon: "text-success",
    bg: "bg-success/8",
    glow: "shadow-[0_0_20px_-4px_hsl(142_60%_48%/0.2)]",
  },
};

export function StatCard({ title, value, icon: Icon, trend, trendUp, variant = "default" }: StatCardProps) {
  const config = variantConfig[variant];

  return (
    <div className="card-glass-hover rounded-2xl p-5">
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-[12px] font-semibold uppercase tracking-[1px] text-muted-foreground">{title}</p>
          <p className="stat-value text-foreground">
            {typeof value === "number" ? value.toLocaleString() : value}
          </p>
          {trend && (
            <p className={`flex items-center gap-1 text-[13px] font-medium ${trendUp ? "text-success" : "text-destructive"}`}>
              <span className="text-[10px]">{trendUp ? "▲" : "▼"}</span>
              {trend}
            </p>
          )}
        </div>
        <div className={`rounded-xl p-2.5 ${config.bg} ${config.glow}`}>
          <Icon className={`h-[18px] w-[18px] ${config.icon}`} />
        </div>
      </div>
    </div>
  );
}
