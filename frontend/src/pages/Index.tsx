import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { SensorCard } from "@/components/dashboard/SensorCard";
import { EquipmentCard } from "@/components/dashboard/EquipmentCard";
import { MetricWidget } from "@/components/dashboard/MetricWidget";
import { GasCompositionChart } from "@/components/dashboard/GasCompositionChart";
import { ProductionChart } from "@/components/dashboard/ProductionChart";
import { SystemStatusBar } from "@/components/dashboard/SystemStatusBar";
import { EventLog } from "@/components/dashboard/EventLog";
import { PrototypeFeatures } from "@/components/dashboard/PrototypeFeatures";
import { SustainabilityMetrics } from "@/components/dashboard/SustainabilityMetrics";
import { PrototypeBadge } from "@/components/dashboard/PrototypeBadge";
import { useDashboardData } from "@/hooks/useDashboardData";
import { AiInsightsPanel } from "@/components/ai/AiInsightsPanel";
import {
  Thermometer,
  Droplets,
  Gauge,
  Wind,
  Zap,
  Factory,
  Fuel,
  IndianRupee,
  Package,
} from "lucide-react";

interface PlantOverviewDashboardProps {
  role?: "admin" | "operator" | "viewer";
  readOnly?: boolean;
}

const equipmentData = [
  { name: "Primary Agitator", type: "Digester #1", status: "running" as const, load: 65, runtime: "1,240h", uptimePct: 99.4 },
  { name: "Biogas Blower", type: "Compression Unit", status: "running" as const, load: 78, runtime: "890h", uptimePct: 98.1 },
  { name: "H₂S Scrubber", type: "Purification", status: "maintenance" as const, load: 85, runtime: "2,100h", uptimePct: 92.7 },
  { name: "Feed Pump", type: "Inlet System", status: "idle" as const, load: 0, runtime: "560h", uptimePct: 96.3 },
];

const gasComposition = [
  { name: "CH₄", value: 96.2, color: "hsl(142, 70%, 45%)" },
  { name: "CO₂", value: 2.8, color: "hsl(185, 60%, 45%)" },
  { name: "H₂S", value: 0.5, color: "hsl(0, 72%, 55%)" },
  { name: "Other", value: 0.5, color: "hsl(220, 15%, 35%)" },
];

const productionData = [
  { time: "00:00", production: 420, target: 450 },
  { time: "04:00", production: 435, target: 450 },
  { time: "08:00", production: 460, target: 450 },
  { time: "12:00", production: 448, target: 450 },
  { time: "16:00", production: 475, target: 450 },
  { time: "20:00", production: 455, target: 450 },
  { time: "Now", production: 450, target: 450 },
];

const normalizeSensorStatus = (status: string): "normal" | "warning" | "critical" => {
  const value = status.toLowerCase();
  if (value.includes("critical") || value.includes("alert") || value.includes("error")) {
    return "critical";
  }
  if (value.includes("warn") || value.includes("maintenance") || value.includes("degraded") || value.includes("idle")) {
    return "warning";
  }
  return "normal";
};

const getSensorIcon = (name: string) => {
  const value = name.toLowerCase();
  if (value.includes("temp")) return <Thermometer className="w-4 h-4" />;
  if (value.includes("ph")) return <Droplets className="w-4 h-4" />;
  if (value.includes("pressure")) return <Gauge className="w-4 h-4" />;
  if (value.includes("h₂s") || value.includes("h2s")) return <Wind className="w-4 h-4" />;
  if (value.includes("flow") || value.includes("methane") || value.includes("gas")) return <Fuel className="w-4 h-4" />;
  return <Zap className="w-4 h-4" />;
};

export function PlantOverviewDashboard({
  role = "admin",
  readOnly = false,
}: PlantOverviewDashboardProps) {
  const { plants, sensors, alerts, healthStatus, loading } = useDashboardData();

  const totalProduction = plants.reduce((sum, plant) => sum + (plant.production || 0), 0);
  const averageEfficiency = plants.length
    ? plants.reduce((sum, plant) => sum + (plant.efficiency || 0), 0) / plants.length
    : 0;
  const openAlerts = alerts.length;
  const criticalAlerts = alerts.filter((alert) => alert.severity === "critical" || alert.severity === "high").length;

  const subtitle =
    role === "viewer"
      ? "Viewer mode · Read-only monitoring"
      : role === "operator"
      ? "Operator mode · Live oversight enabled"
      : "Admin mode · Full operational access";

  return (
    <DashboardLayout
      title="Plant Overview"
      subtitle={subtitle}
    >
      <div className="space-y-6">
        {/* Prototype banner */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <PrototypeBadge />
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] uppercase tracking-wider text-emerald-300">
              {role === "viewer" ? "Viewer" : role === "operator" ? "Operator" : "Admin"}
            </span>
            <span className="rounded-full border border-border/60 bg-background/70 px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted-foreground">
              {readOnly ? "Read-only access" : "Full dashboard access"}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              MVP build · v0.4.0 · AgroGas Cluster
            </span>
          </div>
        </div>

        {/* Live IoT Connectivity */}
        <SystemStatusBar />
        <div className="rounded-lg border border-border/60 bg-background/70 p-4 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-foreground">Backend API</p>
              <p className="text-muted-foreground">Connected to http://localhost:4000</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`inline-flex h-2.5 w-2.5 rounded-full ${healthStatus === "online" ? "bg-emerald-500" : healthStatus === "offline" ? "bg-rose-500" : "bg-amber-500"}`} />
              <span className="text-xs uppercase tracking-wider text-muted-foreground">{healthStatus}</span>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-muted px-2 py-1">Plants: {plants.length}</span>
            <span className="rounded-full bg-muted px-2 py-1">Sensors: {sensors.length}</span>
            <span className="rounded-full bg-muted px-2 py-1">Alerts: {alerts.length}</span>
          </div>
          {loading && (
            <p className="mt-3 text-xs text-muted-foreground">Refreshing live data from the backend...</p>
          )}
        </div>

        {/* Key Metrics */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-foreground">Key Metrics</h2>
            <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-success/10 text-success border border-success/30">
              Live API data
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricWidget title="Daily Production" value={totalProduction.toFixed(1)} unit="tons/day" icon={<Factory className="w-5 h-5" />} variant="success" />
            <MetricWidget title="Open Alerts" value={openAlerts} unit="active" change={criticalAlerts} changeLabel="critical" icon={<IndianRupee className="w-5 h-5" />} />
            <MetricWidget title="Connected Sensors" value={sensors.length} unit="devices" icon={<Package className="w-5 h-5" />} />
            <MetricWidget title="Plant Efficiency" value={averageEfficiency.toFixed(1)} unit="%" icon={<Zap className="w-5 h-5" />} variant="success" />
          </div>
        </div>

        {/* Sensors + Live Event Log */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">Live Sensors · ESP32 Network</h2>
              <span className="text-xs text-muted-foreground">Last updated: Just now</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {sensors.map((sensor, index) => (
                <div key={sensor.id} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                  <SensorCard
                    label={sensor.name}
                    value={sensor.value}
                    unit={sensor.unit}
                    status={normalizeSensorStatus(sensor.status)}
                    trend="stable"
                    device={sensor.id}
                    icon={getSensorIcon(sensor.name)}
                  />
                </div>
              ))}
            </div>
          </div>
          <div>
            <EventLog alerts={alerts} />
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ProductionChart data={productionData} />
          </div>
          <div>
            <GasCompositionChart data={gasComposition} />
          </div>
        </div>

        {/* Equipment */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Equipment Operational Status</h2>
            <span className="text-xs text-muted-foreground">2 running · 1 idle · 1 maintenance</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {equipmentData.map((equipment, index) => (
              <div key={equipment.name} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                <EquipmentCard {...equipment} />
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-lg border border-border/60 bg-background/70 p-4">
            <h2 className="mb-4 text-lg font-semibold text-foreground">Multi-Plant Overview</h2>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                { name: "Plant A", efficiency: "95%", production: "3.2 t", health: "Healthy", alerts: "1" },
                { name: "Plant B", efficiency: "91%", production: "2.7 t", health: "Monitor", alerts: "2" },
                { name: "Plant C", efficiency: "97%", production: "3.6 t", health: "Healthy", alerts: "0" },
              ].map((plant) => (
                <div key={plant.name} className="rounded-lg border border-border/50 bg-muted/20 p-3">
                  <p className="font-medium text-foreground">{plant.name}</p>
                  <p className="mt-2 text-sm text-muted-foreground">Efficiency {plant.efficiency}</p>
                  <p className="text-sm text-muted-foreground">Production {plant.production}</p>
                  <p className="text-sm text-muted-foreground">Health {plant.health}</p>
                  <p className="text-sm text-muted-foreground">Alerts {plant.alerts}</p>
                </div>
              ))}
            </div>
          </div>
          <AiInsightsPanel />
        </div>

        <div className="rounded-lg border border-border/60 bg-background/70 p-4">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Device Management</h2>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {[
              { name: "ESP32-01", firmware: "v1.4.2", wifi: "Online", mqtt: "Connected", sync: "2s ago", power: "Battery 82%" },
              { name: "ESP32-02", firmware: "v1.4.2", wifi: "Online", mqtt: "Connected", sync: "5s ago", power: "AC Power" },
              { name: "ESP32-03", firmware: "v1.4.1", wifi: "Weak", mqtt: "Retry", sync: "18s ago", power: "Battery 41%" },
              { name: "ESP32-04", firmware: "v1.4.2", wifi: "Offline", mqtt: "Offline", sync: "1m ago", power: "Battery 12%" },
            ].map((device) => (
              <div key={device.name} className="rounded-lg border border-border/50 bg-muted/20 p-3 text-sm">
                <p className="font-medium text-foreground">{device.name}</p>
                <p className="mt-2 text-muted-foreground">Firmware {device.firmware}</p>
                <p className="text-muted-foreground">Wi-Fi {device.wifi}</p>
                <p className="text-muted-foreground">MQTT {device.mqtt}</p>
                <p className="text-muted-foreground">Last Sync {device.sync}</p>
                <p className="text-muted-foreground">Power {device.power}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sustainability */}
        <SustainabilityMetrics />

        {/* Prototype vs Future */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Platform Capabilities</h2>
          <PrototypeFeatures />
        </div>
      </div>
    </DashboardLayout>
  );
}
