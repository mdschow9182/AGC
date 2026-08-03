import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown } from "lucide-react";

interface MetricWidgetProps {
  title: string;
  value: string | number;
  unit?: string;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  variant?: "default" | "success" | "warning";
}

export function MetricWidget({
  title,
  value,
  unit,
  change,
  changeLabel,
  icon,
  variant = "default",
}: MetricWidgetProps) {
  const isPositive = change !== undefined && change >= 0;
  
  const variantStyles = {
    default: "from-muted/50 to-muted/20",
    success: "from-success/10 to-success/5",
    warning: "from-warning/10 to-warning/5",
  };

  return (
    <div
      className={cn(
        "relative p-5 rounded-xl border border-border overflow-hidden",
        "bg-gradient-to-br",
        variantStyles[variant]
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
            {title}
          </p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-bold text-foreground font-mono">
              {value}
            </span>
            {unit && (
              <span className="text-sm text-muted-foreground">{unit}</span>
            )}
          </div>
          {change !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              {isPositive ? (
                <ArrowUp className="w-3 h-3 text-success" />
              ) : (
                <ArrowDown className="w-3 h-3 text-destructive" />
              )}
              <span
                className={cn(
                  "text-xs font-medium",
                  isPositive ? "text-success" : "text-destructive"
                )}
              >
                {Math.abs(change)}%
              </span>
              {changeLabel && (
                <span className="text-xs text-muted-foreground">
                  {changeLabel}
                </span>
              )}
            </div>
          )}
        </div>
        {icon && (
          <div className="p-3 rounded-lg bg-primary/10 text-primary">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
