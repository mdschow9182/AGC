import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import EquipmentCard from "@/components/equipment/EquipmentCard";
import EquipmentActivity from "@/components/equipment/EquipmentActivity";
import EquipmentKpi from "@/components/equipment/EquipmentKpi";
import { fetchEquipmentHealth, fetchTelemetry } from "@/lib/api";
import { Activity, Cpu, Gauge, Thermometer, Zap, TrendingUp, AlertTriangle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface EquipmentData {
  id: string;
  name: string;
  status: "Running" | "Stopped" | "Maintenance" | "Fault";
  health: number;
  temperature: number;
  voltage: number;
  current: number;
  power: number;
  runtime: string;
  lastUpdated: string;
  efficiency: number;
  runningHours: string;
  lastMaintenance: string;
  nextMaintenance: string;
}

export default function EquipmentPage() {
  const [equipment, setEquipment] = useState<EquipmentData[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    const loadEquipment = async () => {
      try {
        const response = await fetchEquipmentHealth();
        const telemetry = await fetchTelemetry();
        
        const equipmentData: EquipmentData[] = response.data.map((eq: any) => {
          const status = eq.health >= 90 ? "Running" : eq.health >= 80 ? "Running" : eq.health >= 70 ? "Maintenance" : "Fault";
          
          return {
            id: eq.id,
            name: eq.name,
            status: status as any,
            health: eq.health,
            temperature: eq.temperature,
            voltage: 230 + (Math.random() - 0.5) * 10,
            current: eq.vibration * 1.5,
            power: Math.round(eq.temperature * eq.vibration * 0.1),
            runtime: `${Math.floor(eq.runtime)}h`,
            lastUpdated: new Date().toLocaleTimeString(),
            efficiency: eq.health - Math.random() * 5,
            runningHours: `${Math.floor(eq.runtime * 10)} hrs`,
            lastMaintenance: "2026-07-" + (10 + Math.floor(Math.random() * 20)),
            nextMaintenance: "2026-08-" + (5 + Math.floor(Math.random() * 20))
          };
        });
        
        setEquipment(equipmentData);
        setLastUpdate(new Date());
      } catch (error) {
        console.error("Failed to load equipment", error);
      } finally {
        setLoading(false);
      }
    };

    loadEquipment();
    const interval = setInterval(loadEquipment, 5000);
    return () => clearInterval(interval);
  }, []);

  const equipmentSummary = {
    running: equipment.filter(eq => eq.status === "Running").length,
    offline: equipment.filter(eq => eq.status === "Stopped").length,
    maintenance: equipment.filter(eq => eq.status === "Maintenance").length,
    health: equipment.length > 0 ? Math.round(equipment.reduce((sum, eq) => sum + eq.health, 0) / equipment.length) : 0
  };

  const equipmentActivity = equipment.slice(0, 4).map(eq => ({
    id: eq.id,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    equipment: eq.name,
    event: eq.status
  }));

  const getTimeSinceLastUpdate = () => {
    const seconds = Math.floor((new Date().getTime() - lastUpdate.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    return `${Math.floor(seconds / 3600)}h ago`;
  };

  return (
    <DashboardLayout
      title="Equipment"
      subtitle="Monitor industrial equipment health and operational status"
    >
      <div className="space-y-8">

        {/* Status Bar */}
        <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${loading ? "bg-amber-500 animate-pulse" : "bg-emerald-500"}`} />
                <span className="text-sm text-muted-foreground">
                  {loading ? "Connecting..." : "Live"}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">
                Last updated: {getTimeSinceLastUpdate()}
              </span>
              <span className="text-sm text-muted-foreground">
                Total equipment: {equipment.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Refresh interval: 5 seconds
              </span>
            </div>
          </div>
        </div>

        {/* KPI Section */}
        {loading ? (
          <div className="grid gap-6 md:grid-cols-4">
            <Skeleton className="h-24 rounded-xl" />
            <Skeleton className="h-24 rounded-xl" />
            <Skeleton className="h-24 rounded-xl" />
            <Skeleton className="h-24 rounded-xl" />
          </div>
        ) : (
          <EquipmentKpi
            running={equipmentSummary.running}
            offline={equipmentSummary.offline}
            maintenance={equipmentSummary.maintenance}
            health={equipmentSummary.health}
          />
        )}

        {/* Equipment Overview Cards */}
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-semibold">
              Equipment Overview
            </h2>
            <p className="text-sm text-muted-foreground">
              Live status of all monitored equipment.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {equipment.map((eq) => (
              <EquipmentCard
                key={eq.id}
                equipment={eq}
              />
            ))}
          </div>
        </section>

        {/* Activity */}
        <EquipmentActivity
          activities={equipmentActivity}
        />

        {/* Equipment Health Trends */}
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-semibold">
              Equipment Health Trends
            </h2>
            <p className="text-sm text-muted-foreground">
              Real-time health monitoring and performance metrics.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Health Score Chart */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Health Score Distribution</h3>
                </div>
                <span className="text-xs text-muted-foreground">Current Status</span>
              </div>
              
              <div className="space-y-4">
                {equipment.slice(0, 5).map((eq) => (
                  <div key={eq.id} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{eq.name}</span>
                      <span className={`font-semibold ${eq.health >= 90 ? "text-emerald-600" : eq.health >= 80 ? "text-amber-600" : "text-rose-600"}`}>
                        {eq.health.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${eq.health >= 90 ? "bg-emerald-500" : eq.health >= 80 ? "bg-amber-500" : "bg-rose-500"}`}
                        style={{ width: `${eq.health}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Performance Metrics</h3>
                </div>
                <span className="text-xs text-muted-foreground">Live Data</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Thermometer className="h-4 w-4 text-orange-500" />
                    Avg Temperature
                  </div>
                  <p className="mt-2 text-2xl font-semibold">
                    {equipment.length > 0 ? (equipment.reduce((sum, eq) => sum + eq.temperature, 0) / equipment.length).toFixed(1) : 0}°C
                  </p>
                </div>
                <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Zap className="h-4 w-4 text-amber-500" />
                    Total Power
                  </div>
                  <p className="mt-2 text-2xl font-semibold">
                    {equipment.reduce((sum, eq) => sum + eq.power, 0).toFixed(0)} W
                  </p>
                </div>
                <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Cpu className="h-4 w-4 text-primary" />
                    Avg Efficiency
                  </div>
                  <p className="mt-2 text-2xl font-semibold">
                    {equipment.length > 0 ? (equipment.reduce((sum, eq) => sum + eq.efficiency, 0) / equipment.length).toFixed(1) : 0}%
                  </p>
                </div>
                <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Gauge className="h-4 w-4 text-sky-500" />
                    Total Runtime
                  </div>
                  <p className="mt-2 text-2xl font-semibold">
                    {equipment.reduce((sum, eq) => sum + parseFloat(eq.runtime) || 0, 0).toFixed(0)}h
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Alerts and Recommendations */}
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-semibold">
              Maintenance Alerts
            </h2>
            <p className="text-sm text-muted-foreground">
              Equipment requiring attention based on health scores.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {equipment.filter(eq => eq.health < 90).map((eq) => (
              <div key={eq.id} className={`rounded-xl border p-4 ${eq.health < 75 ? "border-rose-500/30 bg-rose-500/10" : "border-amber-500/30 bg-amber-500/10"}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className={`h-5 w-5 ${eq.health < 75 ? "text-rose-600" : "text-amber-600"}`} />
                    <div>
                      <p className="font-semibold text-foreground">{eq.name}</p>
                      <p className="text-xs text-muted-foreground">Health: {eq.health.toFixed(1)}%</p>
                    </div>
                  </div>
                  <span className={`rounded-full px-2 py-1 text-[10px] font-semibold uppercase ${eq.health < 75 ? "bg-rose-500/15 text-rose-600" : "bg-amber-500/15 text-amber-600"}`}>
                    {eq.health < 75 ? "Critical" : "Warning"}
                  </span>
                </div>
                <div className="mt-3 text-sm text-muted-foreground">
                  {eq.health < 75 
                    ? "Immediate maintenance required. Equipment performance is critically degraded."
                    : "Schedule maintenance soon. Equipment health is below optimal range."}
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  Next maintenance: {eq.nextMaintenance}
                </div>
              </div>
            ))}
          </div>

          {equipment.filter(eq => eq.health < 90).length === 0 && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
              <Activity className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
              <p className="font-semibold text-emerald-900">All Equipment Healthy</p>
              <p className="text-sm text-emerald-700">All equipment is operating within normal parameters.</p>
            </div>
          )}
        </section>

      </div>
    </DashboardLayout>
  );
}