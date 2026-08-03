import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AlertCircle, ArrowUpRight, Droplets, Sparkles, TrendingUp } from "lucide-react";

const metrics = [
  { label: "Storage Tank Level", value: "78%", detail: "2 tanks active" },
  { label: "Daily Digestate Production", value: "34 t", detail: "Stable output" },
  { label: "Weekly Output", value: "214 t", detail: "+6.8% vs last week" },
  { label: "Moisture Content", value: "68%", detail: "Optimal for storage" },
];

const nutrientCards = [
  { label: "pH", value: "7.3", detail: "Balanced" },
  { label: "Nitrogen", value: "2.1%", detail: "High" },
  { label: "Phosphorus", value: "1.4%", detail: "Moderate" },
  { label: "Potassium", value: "1.8%", detail: "High" },
];

const dispatchHistory = [
  { date: "Jul 22", destination: "Organic Farm A", volume: "18 t", status: "Dispatched" },
  { date: "Jul 21", destination: "AgroCoop Hub", volume: "12 t", status: "Queued" },
  { date: "Jul 20", destination: "Community Nursery", volume: "9 t", status: "Completed" },
];

export default function DigestatePage() {
  return (
    <DashboardLayout title="Digestate" subtitle="Digestate handling and process summary">
      <div className="space-y-6">
        <div className="rounded-lg border border-border/60 bg-background/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-foreground">Digestate operations overview</p>
              <p className="mt-1 text-sm text-muted-foreground">The digestate stream is healthy, properly buffered, and suitable for downstream fertilizer use.</p>
            </div>
            <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600">
              Fertilizer-ready
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((item) => (
            <div key={item.label} className="rounded-lg border border-border/60 bg-background/70 p-4">
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className="mt-3 text-2xl font-semibold text-foreground">{item.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <div className="rounded-lg border border-border/60 bg-background/70 p-4 xl:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Fertilizer quality score</h3>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">92 / 100</span>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Droplets className="h-4 w-4 text-primary" />
                  Nutrient profile
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {nutrientCards.map((item) => (
                    <div key={item.label} className="rounded-lg border border-border/50 bg-background/70 p-3">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">{item.label}</p>
                      <p className="mt-1 text-lg font-semibold text-foreground">{item.value}</p>
                      <p className="text-sm text-muted-foreground">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  Production trend
                </div>
                <div className="mt-4 flex h-36 items-end gap-3 rounded-lg border border-border/50 bg-background/70 p-3">
                  {[58, 64, 70, 76, 82, 89].map((value, index) => (
                    <div key={index} className="flex flex-1 flex-col items-center gap-2">
                      <div className="w-full rounded-t-full bg-gradient-to-t from-emerald-500/80 to-cyan-500/70" style={{ height: `${value}%` }} />
                      <span className="text-xs text-muted-foreground">W{index + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border/60 bg-background/70 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Tank level chart</h3>
              <span className="text-xs text-muted-foreground">Current storage</span>
            </div>
            <div className="flex h-44 items-end gap-3 rounded-lg border border-border/50 bg-muted/15 p-4">
              {[42, 58, 63, 71, 78, 82].map((value, index) => (
                <div key={index} className="flex flex-1 flex-col items-center gap-2">
                  <div className="w-full rounded-t-full bg-gradient-to-t from-primary/80 to-emerald-500/70" style={{ height: `${value}%` }} />
                  <span className="text-xs text-muted-foreground">D{index + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-lg border border-border/60 bg-background/70 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Dispatch history</h3>
              <span className="text-xs text-muted-foreground">Recent outbound batches</span>
            </div>
            <div className="space-y-3">
              {dispatchHistory.map((row) => (
                <div key={row.date} className="rounded-lg border border-border/50 bg-muted/20 p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-foreground">{row.destination}</p>
                    <span className="text-sm text-muted-foreground">{row.date}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{row.volume}</span>
                    <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-600">{row.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border/60 bg-background/70 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">AI suggestions</h3>
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 text-emerald-600" />
                <p className="text-sm text-muted-foreground">Digestate quality is suitable for organic fertilizer production and remains within the recommended nutrient balance.</p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-foreground">
                <ArrowUpRight className="h-4 w-4 text-emerald-600" />
                Recommended next action: prepare one additional blending batch for next week’s dispatch.
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
