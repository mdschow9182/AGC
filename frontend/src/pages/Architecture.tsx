import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  Cpu,
  Wifi,
  Cloud,
  Database,
  MonitorSmartphone,
  Bell,
  Gauge,
  ArrowDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Node {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}

const flow: Node[] = [
  { title: "Field Sensors", subtitle: "CH₄ · H₂S · pH · Temp · Pressure · Flow", icon: Gauge, accent: "text-primary" },
  { title: "ESP32 Controller", subtitle: "On-site edge unit · Wi-Fi + GPIO + ADC", icon: Cpu, accent: "text-secondary" },
  { title: "Wi-Fi / MQTT / Firebase", subtitle: "Encrypted telemetry uplink", icon: Wifi, accent: "text-secondary" },
  { title: "Cloud Database", subtitle: "Time-series storage & device registry", icon: Cloud, accent: "text-primary" },
  { title: "Web Dashboard", subtitle: "Operator + admin monitoring console", icon: MonitorSmartphone, accent: "text-primary" },
  { title: "Alert System", subtitle: "SMS / Push / Email · Escalation rules", icon: Bell, accent: "text-warning" },
];

export default function Architecture() {
  return (
    <DashboardLayout
      title="System Architecture"
      subtitle="End-to-end AIoT data flow for the AgroGas Cluster"
    >
      <div className="space-y-8">
        <div className="metric-card">
          <h2 className="text-sm font-semibold text-foreground mb-1">
            AgroGas Cluster — IoT Network Topology
          </h2>
          <p className="text-xs text-muted-foreground">
            Telemetry travels from field-deployed ESP32 nodes through MQTT/Firebase
            into the cloud, where it powers the web dashboard and the alerting layer.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          {flow.map((node, i) => {
            const Icon = node.icon;
            return (
              <div key={node.title} className="w-full max-w-xl flex flex-col items-center">
                <div
                  className={cn(
                    "w-full metric-card flex items-center gap-4 animate-slide-up",
                    "hover:shadow-[0_0_30px_hsl(var(--primary)/0.15)] transition-shadow"
                  )}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className={cn("p-3 rounded-lg bg-muted/40", node.accent)}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">{node.title}</h3>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        STAGE {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{node.subtitle}</p>
                  </div>
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-50 animate-ping" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
                  </span>
                </div>
                {i < flow.length - 1 && (
                  <div className="relative h-10 flex items-center justify-center">
                    <div className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-secondary/40 to-primary/0" />
                    <ArrowDown className="w-4 h-4 text-primary animate-float relative z-10 bg-background rounded-full" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="metric-card">
            <Database className="w-5 h-5 text-primary mb-2" />
            <div className="text-sm font-semibold text-foreground">Edge Layer</div>
            <p className="text-xs text-muted-foreground mt-1">
              ESP32 firmware samples every 2s, debounces noise, and buffers up to 30 min
              of telemetry on local flash during network outages.
            </p>
          </div>
          <div className="metric-card">
            <Cloud className="w-5 h-5 text-secondary mb-2" />
            <div className="text-sm font-semibold text-foreground">Transport</div>
            <p className="text-xs text-muted-foreground mt-1">
              MQTT over TLS with QoS 1 to a managed broker; Firebase Realtime DB acts as
              fallback ingestion when the primary broker is unreachable.
            </p>
          </div>
          <div className="metric-card">
            <Bell className="w-5 h-5 text-warning mb-2" />
            <div className="text-sm font-semibold text-foreground">Alerting</div>
            <p className="text-xs text-muted-foreground mt-1">
              Threshold + rate-of-change rules trigger SMS, push and dashboard alerts with
              operator acknowledgement and audit trail.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
