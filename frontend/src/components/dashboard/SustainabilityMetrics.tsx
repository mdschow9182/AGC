import { Flame, Sprout, Recycle, Leaf, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const metrics = [
  { label: "LPG Cylinders Saved", value: "1,284", unit: "this month", icon: Flame, color: "text-warning", bg: "bg-warning/10" },
  { label: "Organic Fertilizer", value: "8.6", unit: "tonnes / week", icon: Sprout, color: "text-success", bg: "bg-success/10" },
  { label: "Organic Waste Processed", value: "42.3", unit: "tonnes / week", icon: Recycle, color: "text-secondary", bg: "bg-secondary/10" },
  { label: "CO₂ Reduction (est.)", value: "11.4", unit: "tonnes CO₂e", icon: Leaf, color: "text-success", bg: "bg-success/10" },
  { label: "Households Connected", value: "317", unit: "rural homes", icon: Home, color: "text-secondary", bg: "bg-secondary/10" },
];

export function SustainabilityMetrics() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Rural Sustainability Impact</h2>
          <p className="text-xs text-muted-foreground">Aggregated impact across the AgroGas cluster · Projected analytics</p>
        </div>
        <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/30">
          Projected
        </span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {metrics.map((m, i) => {
          const Icon = m.icon;
          return (
            <div
              key={m.label}
              className="metric-card animate-slide-up hover:-translate-y-0.5 transition-transform"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className={cn("inline-flex p-2 rounded-lg mb-3", m.bg)}>
                <Icon className={cn("w-4 h-4", m.color)} />
              </div>
              <div className="font-mono text-2xl font-bold text-foreground">{m.value}</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">
                {m.unit}
              </div>
              <div className="text-xs text-foreground/80 mt-2">{m.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
