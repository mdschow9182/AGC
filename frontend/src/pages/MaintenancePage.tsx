import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AlertTriangle, CalendarDays, Sparkles, TrendingUp } from "lucide-react";

const equipment = [
  { name: "Digester", runningHours: "8,420 h", healthScore: "94%", status: "Healthy", lastService: "Jul 10", nextService: "Aug 02" },
  { name: "Blower", runningHours: "6,180 h", healthScore: "88%", status: "Monitor", lastService: "Jun 28", nextService: "Jul 31" },
  { name: "Compressor", runningHours: "4,950 h", healthScore: "81%", status: "Attention", lastService: "Jun 20", nextService: "Jul 29" },
  { name: "Scrubber", runningHours: "7,310 h", healthScore: "91%", status: "Healthy", lastService: "Jul 12", nextService: "Aug 04" },
  { name: "Pumps", runningHours: "5,640 h", healthScore: "86%", status: "Monitor", lastService: "Jun 30", nextService: "Jul 30" },
  { name: "Valves", runningHours: "3,980 h", healthScore: "90%", status: "Healthy", lastService: "Jul 08", nextService: "Aug 01" },
];

const calendarItems = [
  { day: "Today", task: "Scrubber inspection", time: "09:00" },
  { day: "Tomorrow", task: "Compressor vibration review", time: "11:30" },
  { day: "Thu", task: "Pump lubrication check", time: "14:00" },
  { day: "Fri", task: "Valve actuator test", time: "10:15" },
];

export default function MaintenancePage() {
  return (
    <DashboardLayout title="Maintenance" subtitle="Preventive maintenance overview for the AGC plant">
      <div className="space-y-6">
        <div className="rounded-lg border border-border/60 bg-background/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-foreground">Preventive maintenance strategy</p>
              <p className="mt-1 text-sm text-muted-foreground">The maintenance schedule is active and aligned with equipment health targets.</p>
            </div>
            <div className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-600">
              1 equipment needs attention
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {equipment.map((item) => (
            <div key={item.name} className="rounded-lg border border-border/60 bg-background/70 p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">{item.name}</h3>
                <span className={`rounded-full px-2 py-1 text-xs ${item.status === "Healthy" ? "bg-emerald-500/10 text-emerald-600" : item.status === "Monitor" ? "bg-amber-500/10 text-amber-600" : "bg-rose-500/10 text-rose-600"}`}>
                  {item.status}
                </span>
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Running Hours</span>
                  <span className="font-medium text-foreground">{item.runningHours}</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Health Score</span>
                  <span className="font-medium text-foreground">{item.healthScore}</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Last Service</span>
                  <span className="font-medium text-foreground">{item.lastService}</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Next Service</span>
                  <span className="font-medium text-foreground">{item.nextService}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-lg border border-border/60 bg-background/70 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Equipment health trend</h3>
              <TrendingUp className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="flex h-40 items-end gap-3 rounded-lg border border-border/50 bg-muted/15 p-4">
              {[72, 76, 81, 84, 88, 91].map((value, index) => (
                <div key={index} className="flex flex-1 flex-col items-center gap-2">
                  <div className="w-full rounded-t-full bg-gradient-to-t from-primary/80 to-emerald-500/70" style={{ height: `${value}%` }} />
                  <span className="text-xs text-muted-foreground">M{index + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border/60 bg-background/70 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Downtime history</h3>
              <span className="text-xs text-muted-foreground">Past 6 months</span>
            </div>
            <div className="space-y-3">
              {[{ label: "Minor inspection", value: "2.4 hrs" }, { label: "Planned service", value: "5.1 hrs" }, { label: "Unplanned stop", value: "1.2 hrs" }].map((row) => (
                <div key={row.label} className="rounded-lg border border-border/50 bg-muted/20 p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{row.label}</span>
                    <span className="font-medium text-muted-foreground">{row.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-lg border border-border/60 bg-background/70 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Maintenance cost</h3>
              <span className="text-xs text-muted-foreground">Quarterly spend</span>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-semibold text-foreground">₹4.8L</p>
                  <p className="mt-1 text-sm text-muted-foreground">Projected maintenance spend</p>
                </div>
                <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-600">+7% vs last quarter</div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border/60 bg-background/70 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Maintenance calendar</h3>
              <CalendarDays className="h-4 w-4 text-primary" />
            </div>
            <div className="space-y-3">
              {calendarItems.map((item) => (
                <div key={item.day} className="rounded-lg border border-border/50 bg-muted/20 p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-foreground">{item.task}</p>
                    <span className="text-sm text-muted-foreground">{item.time}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{item.day}</p>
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
                <h3 className="font-semibold text-foreground">AI maintenance panel</h3>
                <p className="mt-1 text-sm text-muted-foreground">Compressor vibration increased by 12%. Recommend preventive maintenance.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-sm font-medium text-amber-600">
              <AlertTriangle className="h-4 w-4" />
              Action recommended
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
