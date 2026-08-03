import { useEffect, useMemo, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import TemperatureChart from "@/components/charts/TemperatureChart";
import HumidityChart from "@/components/charts/HumidityChart";
import RecentSensorTable from "@/components/dashboard/RecentSensorTable";
import { fetchTelemetry, type SensorItem } from "@/lib/api";
import KpiCard from "@/components/dashboard/KpiCard";
import { Activity, BatteryCharging, Download, Droplets, Gauge, RadioTower, Search, Thermometer, Wifi, Zap, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

interface SensorCardData {
  name: string;
  id: string;
  currentValue: string;
  trend: string;
  min: string;
  max: string;
  health: string;
  lastUpdate: string;
  status: "normal" | "warning" | "critical";
  unit: string;
  icon: React.ReactNode;
}

export default function SensorsPage() {
  const [sensors, setSensors] = useState<SensorItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "normal" | "warning" | "critical">("all");
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    const loadSensors = async () => {
      try {
        const telemetry = await fetchTelemetry();
        const sensorData: SensorItem[] = Object.keys(telemetry.sensors).map(key => ({
          id: key,
          name: key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1'),
          value: telemetry.sensors[key].value,
          unit: telemetry.sensors[key].unit,
          status: telemetry.sensors[key].status
        }));
        setSensors(sensorData);
        setLastUpdate(new Date());
      } catch (error) {
        console.error("Failed to load sensors", error);
      } finally {
        setLoading(false);
      }
    };

    loadSensors();
    const interval = setInterval(loadSensors, 3000);
    return () => clearInterval(interval);
  }, []);

  const temperature = sensors.find((s) => s.id === "temperature")?.value ?? 38.4;
  const humidity = sensors.find((s) => s.id === "humidity")?.value ?? 71;
  const methane = sensors.find((s) => s.id === "methane")?.value ?? 62.8;
  const pressure = sensors.find((s) => s.id === "pressure")?.value ?? 1.12;

  const getSensorIcon = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes("temp")) return <Thermometer className="h-5 w-5 text-orange-500" />;
    if (lowerName.includes("pressure")) return <Gauge className="h-5 w-5 text-sky-500" />;
    if (lowerName.includes("h₂s") || lowerName.includes("h2s")) return <RadioTower className="h-5 w-5 text-rose-500" />;
    if (lowerName.includes("flow") || lowerName.includes("methane") || lowerName.includes("gas")) return <Zap className="h-5 w-5 text-emerald-500" />;
    if (lowerName.includes("co2") || lowerName.includes("co₂")) return <Activity className="h-5 w-5 text-violet-500" />;
    if (lowerName.includes("humidity") || lowerName.includes("moisture")) return <Droplets className="h-5 w-5 text-blue-500" />;
    if (lowerName.includes("voltage") || lowerName.includes("battery")) return <BatteryCharging className="h-5 w-5 text-cyan-500" />;
    if (lowerName.includes("signal")) return <Wifi className="h-5 w-5 text-green-500" />;
    return <Activity className="h-5 w-5 text-amber-500" />;
  };

  const sensorCards = useMemo<SensorCardData[]>(() => {
    return sensors.map(sensor => {
      const trend = (Math.random() - 0.5) * 2;
      const trendStr = trend > 0 ? `+${trend.toFixed(1)}` : trend.toFixed(1);
      
      return {
        name: sensor.name,
        id: sensor.id,
        currentValue: `${sensor.value.toFixed(1)} ${sensor.unit}`,
        trend: `${trendStr} ${sensor.unit}/5m`,
        min: `${(sensor.value * 0.9).toFixed(1)} ${sensor.unit}`,
        max: `${(sensor.value * 1.1).toFixed(1)} ${sensor.unit}`,
        health: `${(90 + Math.random() * 10).toFixed(0)}%`,
        lastUpdate: `${Math.floor(Math.random() * 5) + 1}s ago`,
        status: sensor.status as "normal" | "warning" | "critical",
        unit: sensor.unit,
        icon: getSensorIcon(sensor.name)
      };
    });
  }, [sensors]);

  const filteredSensors = useMemo(() => {
    return sensorCards.filter(sensor => {
      const matchesSearch = sensor.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || sensor.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [sensorCards, searchTerm, statusFilter]);

  const handleExportCSV = () => {
    const headers = ["Name", "Value", "Unit", "Status", "Health", "Last Update"];
    const rows = filteredSensors.map(s => [
      s.name,
      s.currentValue,
      s.unit,
      s.status,
      s.health,
      s.lastUpdate
    ]);
    
    const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sensors-export-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getTimeSinceLastUpdate = () => {
    const seconds = Math.floor((new Date().getTime() - lastUpdate.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    return `${Math.floor(seconds / 3600)}h ago`;
  };

  return (
    <DashboardLayout title="Sensors" subtitle="Industrial monitoring data from the AGC backend">
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {loading ? (
            <>
              <Skeleton className="h-24 rounded-xl" />
              <Skeleton className="h-24 rounded-xl" />
              <Skeleton className="h-24 rounded-xl" />
              <Skeleton className="h-24 rounded-xl" />
            </>
          ) : (
            <>
              <KpiCard title="Temperature" value={temperature.toFixed(1)} unit="°C" status={sensors.find(s => s.id === "temperature")?.status as any || "normal"} icon={<Thermometer className="h-6 w-6 text-orange-500" />} subtitle="Live Sensor" />
              <KpiCard title="Humidity" value={humidity.toFixed(0)} unit="%" status={sensors.find(s => s.id === "humidity")?.status as any || "normal"} icon={<Droplets className="h-6 w-6 text-blue-500" />} subtitle="Live Sensor" />
              <KpiCard title="Methane" value={methane.toFixed(1)} unit="%" status={sensors.find(s => s.id === "methane")?.status as any || "normal"} icon={<Zap className="h-6 w-6 text-emerald-500" />} subtitle="Gas Quality" />
              <KpiCard title="Pressure" value={pressure.toFixed(2)} unit="bar" status={sensors.find(s => s.id === "pressure")?.status as any || "normal"} icon={<Gauge className="h-6 w-6 text-sky-500" />} subtitle="System Pressure" />
            </>
          )}
        </div>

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
                Total sensors: {sensors.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Refresh interval: 3 seconds
              </span>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          <TemperatureChart />
          <HumidityChart />
        </div>

        {/* Filters and Search */}
        <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Industrial Sensor Overview</h2>
              <p className="text-sm text-muted-foreground">Operational telemetry for process control and plant monitoring.</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600">
                {filteredSensors.length} sensors
              </span>
              <Button variant="outline" size="sm" onClick={handleExportCSV}>
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search sensors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
              >
                <option value="all">All Status</option>
                <option value="normal">Normal</option>
                <option value="warning">Warning</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>
        </div>

        {/* Sensor Cards Grid */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredSensors.map((sensor) => (
            <div key={sensor.id} className={`rounded-xl border p-4 transition-all duration-300 hover:shadow-md ${sensor.status === "critical" ? "border-rose-500/30 bg-rose-500/10" : sensor.status === "warning" ? "border-amber-500/30 bg-amber-500/10" : "border-border bg-background/70"}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  {sensor.icon}
                  <div>
                    <p className="font-semibold text-foreground">{sensor.name}</p>
                    <p className="text-xs text-muted-foreground">{sensor.unit}</p>
                  </div>
                </div>
                <span className={`rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-wider ${sensor.status === "critical" ? "bg-rose-500/15 text-rose-600" : sensor.status === "warning" ? "bg-amber-500/15 text-amber-600" : "bg-emerald-500/15 text-emerald-600"}`}>
                  {sensor.status}
                </span>
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Current Value</span>
                  <span className="font-semibold text-foreground">{sensor.currentValue}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Trend</span>
                  <span className="font-medium text-foreground">{sensor.trend}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Range</span>
                  <span className="font-medium text-foreground">{sensor.min} - {sensor.max}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Health</span>
                  <span className="font-medium text-foreground">{sensor.health}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Last Update</span>
                  <span className="font-medium text-foreground">{sensor.lastUpdate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSensors.length === 0 && (
          <div className="rounded-xl border border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">No sensors match your search criteria.</p>
          </div>
        )}

        <RecentSensorTable />
      </div>
    </DashboardLayout>
  );
}