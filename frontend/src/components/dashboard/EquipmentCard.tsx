import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Power, Settings, Activity, Wrench, AlertOctagon, PauseCircle, PlayCircle } from "lucide-react";

interface EquipmentCardProps {
  name: string;
  type: string;
  status: "running" | "idle" | "maintenance" | "fault";
  load?: number;
  runtime?: string;
  uptimePct?: number;
  onToggle?: () => void;
  icon?: React.ReactNode;
}

export function EquipmentCard({
  name,
  type,
  status,
  load,
  runtime,
  uptimePct,
  onToggle,
  icon,
}: EquipmentCardProps) {
  const statusConfig = {
    running: {
      label: "Running",
      color: "text-success",
      bg: "bg-success/10",
      indicator: "status-online",
      Icon: PlayCircle,
      pulse: true,
    },
    idle: {
      label: "Idle",
      color: "text-muted-foreground",
      bg: "bg-muted",
      indicator: "status-offline",
      Icon: PauseCircle,
      pulse: false,
    },
    maintenance: {
      label: "Maintenance Required",
      color: "text-warning",
      bg: "bg-warning/10",
      indicator: "status-warning",
      Icon: Wrench,
      pulse: true,
    },
    fault: {
      label: "Fault Detected",
      color: "text-destructive",
      bg: "bg-destructive/10",
      indicator: "status-critical",
      Icon: AlertOctagon,
      pulse: true,
    },
  };

  const config = statusConfig[status];
  const StatusIcon = config.Icon;
  const isRunning = status === "running";

  return (
    <div className="metric-card group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "p-2 rounded-lg",
              isRunning ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
            )}
          >
            {icon || <Settings className="w-5 h-5" />}
          </div>
          <div>
            <h4 className="font-medium text-foreground">{name}</h4>
            <p className="text-xs text-muted-foreground">{type}</p>
          </div>
        </div>
        <div className={cn("status-indicator", config.indicator)} />
      </div>

      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <span className={cn("inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium", config.bg, config.color)}>
          <StatusIcon className={cn("w-3 h-3", config.pulse && status !== "idle" && "animate-pulse")} />
          {config.label}
        </span>
        {load !== undefined && (
          <span className="text-xs text-muted-foreground">Load: {load}%</span>
        )}
      </div>

      {load !== undefined && (
        <div className="mb-3">
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-500",
                load > 80 ? "bg-destructive" : load > 60 ? "bg-warning" : "bg-primary"
              )}
              style={{ width: `${load}%` }}
            />
          </div>
        </div>
      )}

      {uptimePct !== undefined && (
        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-muted-foreground mb-3">
          <span>Uptime (30d)</span>
          <span className="font-mono text-foreground">{uptimePct.toFixed(1)}%</span>
        </div>
      )}

      <div className="flex items-center justify-between">
        {runtime && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Activity className="w-3 h-3" />
            <span>Runtime: {runtime}</span>
          </div>
        )}
        <Button
          variant={isRunning ? "destructive" : "success"}
          size="xs"
          onClick={onToggle}
          className="ml-auto"
        >
          <Power className="w-3 h-3 mr-1" />
          {isRunning ? "Stop" : "Start"}
        </Button>
      </div>
    </div>
  );
}
