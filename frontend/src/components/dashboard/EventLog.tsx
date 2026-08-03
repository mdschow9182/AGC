import { cn } from "@/lib/utils";
import { AlertCircle, AlertTriangle, Info, Activity } from "lucide-react";
import { useEffect, useState } from "react";
import type { AlertItem } from "@/lib/api";

type Severity = "critical" | "warning" | "info";

interface EventEntry {
  id: string;
  time: string;
  type: string;
  severity: Severity;
  device: string;
  message: string;
}

const seed: EventEntry[] = [
  { id: "e1", time: "05:35 PM", type: "Equipment", severity: "info", device: "PUMP-01", message: "Feed pump restarted automatically" },
  { id: "e2", time: "05:33 PM", type: "Safety", severity: "critical", device: "ESP32-GAS-02", message: "Gas leak alert triggered near digester #2" },
  { id: "e3", time: "05:31 PM", type: "Sensor", severity: "warning", device: "ESP32-CH4-01", message: "Methane level exceeded 96% threshold" },
  { id: "e4", time: "05:24 PM", type: "Network", severity: "info", device: "MQTT", message: "Reconnected to broker after 3s delay" },
  { id: "e5", time: "05:18 PM", type: "Sensor", severity: "warning", device: "ESP32-H2S-01", message: "H₂S concentration rising (11ppm)" },
  { id: "e6", time: "05:10 PM", type: "Cloud", severity: "info", device: "Firebase", message: "Daily telemetry batch uploaded (2,184 records)" },
];

const severityConfig = {
  critical: { icon: AlertCircle, color: "text-destructive", bg: "bg-destructive/10", ring: "ring-destructive/30" },
  warning: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10", ring: "ring-warning/30" },
  info: { icon: Info, color: "text-secondary", bg: "bg-secondary/10", ring: "ring-secondary/30" },
};

interface EventLogProps {
  alerts?: AlertItem[];
}

export function EventLog({ alerts = [] }: EventLogProps) {
  const [events, setEvents] = useState<EventEntry[]>(seed);

  useEffect(() => {
    if (alerts.length > 0) {
      const mappedEvents = alerts.slice(0, 6).map((alert, index) => ({
        id: `${alert.id}-${index}`,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true }).toUpperCase(),
        type: alert.title.toLowerCase().includes("sensor") ? "Sensor" : alert.title.toLowerCase().includes("equipment") ? "Equipment" : "System",
        severity: (alert.severity === "high" || alert.severity === "critical" ? "critical" : alert.severity === "warning" ? "warning" : "info") as Severity,
        device: alert.title,
        message: alert.message,
      }));
      setEvents(mappedEvents);
    }
  }, [alerts]);

  // Simulate live events trickling in
  useEffect(() => {
    const samples: Omit<EventEntry, "id" | "time">[] = [
      { type: "Sensor", severity: "info", device: "ESP32-TEMP-01", message: "Digester temperature stable at 38.4°C" },
      { type: "Network", severity: "warning", device: "MQTT", message: "Latency spike detected (1.8s)" },
      { type: "Sensor", severity: "info", device: "ESP32-PH-01", message: "pH reading received: 7.21" },
    ];
    const t = setInterval(() => {
      const pick = samples[Math.floor(Math.random() * samples.length)];
      const now = new Date();
      const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true }).toUpperCase();
      setEvents((prev) => [{ id: `${Date.now()}`, time, ...pick }, ...prev].slice(0, 12));
    }, 8000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="metric-card h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Live Event Log</h3>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Streaming</span>
        </div>
      </div>
      <div className="space-y-2 overflow-y-auto max-h-[420px] pr-1">
        {events.map((e) => {
          const cfg = severityConfig[e.severity];
          const Icon = cfg.icon;
          return (
            <div
              key={e.id}
              className={cn(
                "flex items-start gap-3 p-3 rounded-lg border border-border/50 bg-muted/20 hover:bg-muted/40 transition-colors animate-slide-up"
              )}
            >
              <div className={cn("p-1.5 rounded-md ring-1", cfg.bg, cfg.ring)}>
                <Icon className={cn("w-3.5 h-3.5", cfg.color)} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-mono text-muted-foreground">{e.time}</span>
                  <span className={cn("text-[10px] uppercase tracking-wider font-semibold", cfg.color)}>
                    {e.severity}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    · {e.type}
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-foreground/80">
                    {e.device}
                  </span>
                </div>
                <p className="text-xs text-foreground/90 mt-1">{e.message}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
