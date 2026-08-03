import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus, ShieldCheck, ShieldAlert, ShieldX } from "lucide-react";

interface SensorCardProps {
  label: string;
  value: string | number;
  unit: string;
  status: "normal" | "warning" | "critical";
  trend?: "up" | "down" | "stable";
  min?: number;
  max?: number;
  icon?: React.ReactNode;
  device?: string;
}

export function SensorCard({
  label,
  value,
  unit,
  status,
  trend = "stable",
  min,
  max,
  icon,
  device,
}: SensorCardProps) {
  const statusColors = {
    normal: "border-status-online/30",
    warning: "border-status-warning/30",
    critical: "border-status-critical/30",
  };

  const statusGlow = {
    normal: "",
    warning: "shadow-[0_0_20px_hsl(var(--status-warning)/0.15)]",
    critical: "shadow-[0_0_20px_hsl(var(--status-critical)/0.2)]",
  };

  const healthConfig = {
    normal: { Icon: ShieldCheck, label: "Healthy", color: "text-success", bg: "bg-success/10" },
    warning: { Icon: ShieldAlert, label: "Degraded", color: "text-warning", bg: "bg-warning/10" },
    critical: { Icon: ShieldX, label: "Critical", color: "text-destructive", bg: "bg-destructive/10" },
  };
  const health = healthConfig[status];
  const HealthIcon = health.Icon;

  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor = trend === "up" ? "text-success" : trend === "down" ? "text-destructive" : "text-muted-foreground";

  return (
    <div
      className={cn(
        "metric-card group hover:scale-[1.02] transition-transform duration-300",
        statusColors[status],
        statusGlow[status]
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 min-w-0">
          {icon && <div className="text-muted-foreground shrink-0">{icon}</div>}
          <div className="min-w-0">
            <span className="sensor-label block truncate">{label}</span>
            {device && (
              <span className="text-[9px] font-mono text-muted-foreground/70 block truncate">
                {device}
              </span>
            )}
          </div>
        </div>
        <div className={cn("status-indicator shrink-0", `status-${status}`)} />
      </div>

      <div className="flex items-baseline gap-2 mb-2">
        <span className="sensor-value">{value}</span>
        <span className="text-sm text-muted-foreground">{unit}</span>
      </div>

      <div className="flex items-center justify-between gap-2 mb-2">
        <div className={cn("inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium", health.bg, health.color)}>
          <HealthIcon className="w-3 h-3" />
          <span>{health.label}</span>
        </div>
        <div className="flex items-center gap-1 text-xs">
          <TrendIcon className={cn("w-3 h-3", trendColor)} />
          <span className={trendColor}>
            {trend === "up" ? "Rising" : trend === "down" ? "Falling" : "Stable"}
          </span>
        </div>
      </div>

      {min !== undefined && max !== undefined && (
        <div className="text-[10px] text-muted-foreground">
          Range: {min}–{max} {unit}
        </div>
      )}
    </div>
  );
}
