import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AlertTriangle, ArrowUpRight, CheckCircle2, Droplets, Gauge, Sparkles, TrendingUp, Wind } from "lucide-react";

const processCards = [
  { label: "Methane %", value: "96.2%", detail: "Stable output", tone: "text-emerald-600" },
  { label: "CO₂ %", value: "2.8%", detail: "Within target", tone: "text-cyan-600" },
  { label: "H₂S ppm", value: "9.4", detail: "Elevated", tone: "text-amber-600" },
  { label: "Oxygen %", value: "0.4%", detail: "Low and safe", tone: "text-emerald-600" },
  { label: "Gas Flow Rate", value: "438 m³/h", detail: "Steady", tone: "text-primary" },
  { label: "Pressure", value: "2.6 bar", detail: "Nominal", tone: "text-primary" },
  { label: "Temperature", value: "39.2°C", detail: "Controlled", tone: "text-primary" },
];

const equipmentStatus = [
  { name: "H₂S Scrubber", state: "Operational", detail: "Efficiency 92%" },
  { name: "Activated Carbon Filter", state: "Optimal", detail: "Life 74%" },
  { name: "Moisture Separator", state: "Check", detail: "Drain cycle pending" },
  { name: "Gas Compressor", state: "Stable", detail: "Load 68%" },
];

const trendBars = [
  { label: "Gas Quality Trend", values: [74, 78, 82, 86, 89, 91], color: "from-emerald-500/80 to-cyan-500/70" },
  { label: "Methane Trend", values: [86, 88, 90, 92, 94, 96], color: "from-primary/80 to-emerald-500/70" },
  { label: "H₂S Trend", values: [11, 10, 10, 9, 8, 9], color: "from-amber-500/80 to-rose-500/70" },
];

export default function PurificationPage() {
  return (
    <DashboardLayout title="Gas Purification" subtitle="Biogas purification status and process checks">
      <div className="space-y-6">
        <div className="rounded-lg border border-border/60 bg-background/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-foreground">Purification loop overview</p>
              <p className="mt-1 text-sm text-muted-foreground">The treatment train is operating normally with one parameter trending upward and requiring attention.</p>
            </div>
            <div className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-600">
              H₂S watch condition
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {processCards.map((card) => (
            <div key={card.label} className="rounded-lg border border-border/60 bg-background/70 p-4">
              <p className="text-sm text-muted-foreground">{card.label}</p>
              <p className={`mt-3 text-2xl font-semibold ${card.tone}`}>{card.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{card.detail}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <div className="rounded-lg border border-border/60 bg-background/70 p-4 xl:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Equipment status</h3>
              <span className="text-xs text-muted-foreground">Current treatment units</span>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {equipmentStatus.map((item) => (
                <div key={item.name} className="rounded-lg border border-border/50 bg-muted/20 p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-foreground">{item.name}</p>
                    <span className={`rounded-full px-2 py-1 text-xs ${item.state === "Operational" || item.state === "Optimal" || item.state === "Stable" ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}`}>
                      {item.state}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border/60 bg-background/70 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Status indicators</h3>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="space-y-4">
              <div className="rounded-lg border border-border/50 bg-muted/20 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Purification efficiency</span>
                  <span className="font-medium text-foreground">92.4%</span>
                </div>
              </div>
              <div className="rounded-lg border border-border/50 bg-muted/20 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Filter remaining life</span>
                  <span className="font-medium text-foreground">74%</span>
                </div>
              </div>
              <div className="rounded-lg border border-border/50 bg-muted/20 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Next maintenance</span>
                  <span className="font-medium text-foreground">6 hrs</span>
                </div>
              </div>
              <div className="rounded-lg border border-border/50 bg-muted/20 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Scrubber health</span>
                  <span className="font-medium text-foreground">Good</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-lg border border-border/60 bg-background/70 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Gas quality trend</h3>
              <div className="flex items-center gap-2 text-sm text-emerald-600">
                <TrendingUp className="h-4 w-4" />
                Improving
              </div>
            </div>
            <div className="flex h-44 items-end gap-3 rounded-lg border border-border/50 bg-muted/15 p-4">
              {[56, 63, 70, 74, 79, 84, 89].map((value, index) => (
                <div key={index} className="flex flex-1 flex-col items-center gap-2">
                  <div className="w-full rounded-t-full bg-gradient-to-t from-emerald-500/80 to-cyan-500/70" style={{ height: `${value}%` }} />
                  <span className="text-xs text-muted-foreground">T{index + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border/60 bg-background/70 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Methane & H₂S trends</h3>
              <span className="text-xs text-muted-foreground">Process behavior</span>
            </div>
            <div className="space-y-4">
              {trendBars.map((bar) => (
                <div key={bar.label}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-foreground">{bar.label}</span>
                    <span className="text-muted-foreground">{bar.values[bar.values.length - 1]}%</span>
                  </div>
                  <div className="flex h-10 items-end gap-2 rounded-lg border border-border/50 bg-muted/15 p-2">
                    {bar.values.map((value) => (
                      <div key={`${bar.label}-${value}`} className={`flex-1 rounded-full bg-gradient-to-t ${bar.color}`} style={{ height: `${value}%` }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border/60 bg-background/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="rounded-md bg-primary/10 p-2 text-primary">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">AI recommendation</h3>
                <p className="mt-1 text-sm text-muted-foreground">H₂S concentration is increasing. Recommend scrubber inspection within 6 hours.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-sm font-medium text-amber-600">
              <AlertTriangle className="h-4 w-4" />
              Priority action
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
