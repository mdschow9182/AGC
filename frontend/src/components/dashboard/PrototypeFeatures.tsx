import { CheckCircle2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const current = [
  "Gas leakage detection",
  "Temperature monitoring",
  "ESP32 dashboard integration",
  "Alert system",
  "Real-time sensor monitoring",
];

const future = [
  "AI predictive analytics",
  "Smart gas billing",
  "Automated valve control",
  "Predictive maintenance",
  "Multi-village deployment",
  "Carbon analytics",
];

export function PrototypeFeatures() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="metric-card">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle2 className="w-4 h-4 text-success" />
          <h3 className="text-sm font-semibold text-foreground">
            Currently Implemented · Prototype
          </h3>
        </div>
        <ul className="space-y-2">
          {current.map((f) => (
            <li
              key={f}
              className="flex items-center gap-3 p-2.5 rounded-lg bg-success/5 border border-success/20"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-success shadow-[0_0_6px_hsl(var(--success))]" />
              <span className="text-sm text-foreground">{f}</span>
              <span className="ml-auto text-[10px] uppercase tracking-wider text-success font-semibold">
                Live
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="metric-card">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-secondary" />
          <h3 className="text-sm font-semibold text-foreground">
            Future Expansion Roadmap
          </h3>
        </div>
        <ul className="space-y-2">
          {future.map((f) => (
            <li
              key={f}
              className={cn(
                "flex items-center gap-3 p-2.5 rounded-lg bg-secondary/5 border border-secondary/20"
              )}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              <span className="text-sm text-foreground/80">{f}</span>
              <span className="ml-auto text-[10px] uppercase tracking-wider text-secondary font-semibold px-2 py-0.5 rounded-full bg-secondary/10 border border-secondary/30">
                Coming Soon
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
