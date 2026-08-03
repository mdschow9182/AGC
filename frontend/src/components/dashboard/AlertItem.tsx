import { cn } from "@/lib/utils";
import { AlertTriangle, AlertCircle, Info, X, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AlertItemProps {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  message: string;
  timestamp: string;
  onDismiss?: (id: string) => void;
}

export function AlertItem({
  id,
  type,
  title,
  message,
  timestamp,
  onDismiss,
}: AlertItemProps) {
  const typeConfig = {
    critical: {
      icon: AlertCircle,
      color: "text-destructive",
      bg: "bg-destructive/10",
      border: "border-destructive/30",
    },
    warning: {
      icon: AlertTriangle,
      color: "text-warning",
      bg: "bg-warning/10",
      border: "border-warning/30",
    },
    info: {
      icon: Info,
      color: "text-secondary",
      bg: "bg-secondary/10",
      border: "border-secondary/30",
    },
  };

  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "p-4 rounded-lg border animate-slide-in-right",
        config.bg,
        config.border
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn("p-1.5 rounded-md", config.bg)}>
          <Icon className={cn("w-4 h-4", config.color)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4 className={cn("font-medium text-sm", config.color)}>{title}</h4>
            {onDismiss && (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 shrink-0"
                onClick={() => onDismiss(id)}
              >
                <X className="w-3 h-3" />
              </Button>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-1">{message}</p>
          <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{timestamp}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
