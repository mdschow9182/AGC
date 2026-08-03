import { cn } from "@/lib/utils";
import { Cpu, Wifi, Cloud, Radio, Clock } from "lucide-react";

type Status = "online" | "warning" | "offline";

interface StatusItem {
  label: string;
  value: string;
  status: Status;
  icon: React.ComponentType<{ className?: string }>;
}

const items: StatusItem[] = [
  { label: "ESP32", value: "Connected", status: "online", icon: Cpu },
  { label: "Wi-Fi", value: "AgroNet · -54 dBm", status: "online", icon: Wifi },
  { label: "Cloud Sync", value: "Synced", status: "online", icon: Cloud },
  { label: "MQTT Broker", value: "Delayed (2.1s)", status: "warning", icon: Radio },
  { label: "Last Sync", value: "12s ago", status: "online", icon: Clock },
];

const dotColor = (s: Status) =>
  s === "online" ? "bg-success shadow-[0_0_8px_hsl(var(--success)/0.7)]" :
  s === "warning" ? "bg-warning shadow-[0_0_8px_hsl(var(--warning)/0.7)] animate-pulse" :
  "bg-destructive shadow-[0_0_8px_hsl(var(--destructive)/0.7)] animate-pulse";

const labelColor = (s: Status) =>
  s === "online" ? "text-success" : s === "warning" ? "text-warning" : "text-destructive";

export function SystemStatusBar() {
  return (
    <div className="glass-card rounded-xl p-3 flex flex-wrap items-center gap-x-6 gap-y-3">
      <div className="flex items-center gap-2 pr-3 border-r border-border/60">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-60 animate-ping" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
        </span>
        <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
          Live IoT Network
        </span>
      </div>
      {items.map((it) => {
        const Icon = it.icon;
        return (
          <div key={it.label} className="flex items-center gap-2 min-w-0">
            <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground leading-tight">
                {it.label}
              </span>
              <div className="flex items-center gap-1.5">
                <span className={cn("w-1.5 h-1.5 rounded-full", dotColor(it.status))} />
                <span className={cn("text-xs font-medium font-mono", labelColor(it.status))}>
                  {it.value}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
