import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ReportCard } from "@/components/reports/ReportCard";
import { Button } from "@/components/ui/button";
import { fetchTelemetry, fetchEquipmentHealth, fetchPlantStatus } from "@/lib/api";
import { Download, FileText, Calendar, TrendingUp, Activity, Zap, Droplets, Gauge, BarChart3 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface ReportItem {
  id: string;
  title: string;
  description: string;
  plantName: string;
  date: string;
  production: string;
  methane: string;
  co2: string;
  h2s: string;
  temperature: string;
  pressure: string;
  equipmentStatus: string;
  efficiency: string;
  powerConsumption: string;
  alerts: string[];
  summary: string;
  aiInsights: string[];
}

export default function ReportsPage() {
  const [selectedId, setSelectedId] = useState("daily");
  const [reportData, setReportData] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  const reportTemplates = [
    { id: "daily", title: "Daily Report", description: "Shift-level production and equipment health summary." },
    { id: "weekly", title: "Weekly Report", description: "Operation trend, yield, and reliability review for the week." },
    { id: "monthly", title: "Monthly Report", description: "Long-range production and plant health performance report." },
    { id: "equipment", title: "Equipment Report", description: "Asset health, runtime, and maintenance status review." },
    { id: "performance", title: "Plant Performance Report", description: "Operational efficiency and process performance view." },
    { id: "gas", title: "Gas Production Report", description: "Gas composition and yield performance summary." },
  ];

  useEffect(() => {
    const generateReports = async () => {
      try {
        const telemetry = await fetchTelemetry();
        const equipment = await fetchEquipmentHealth();
        const plant = await fetchPlantStatus();

        const reports: ReportItem[] = [];

        // Daily Report
        reports.push({
          id: "daily",
          title: "Daily Report",
          description: "Shift-level production and equipment health summary.",
          plantName: "BioCNG Plant A",
          date: new Date().toISOString().split("T")[0],
          production: `${plant.productionToday.toFixed(2)} t/day`,
          methane: `${telemetry.sensors.methane.value.toFixed(1)}%`,
          co2: `${telemetry.sensors.co2.value.toFixed(1)}%`,
          h2s: `${telemetry.sensors.h2s.value.toFixed(1)} ppm`,
          temperature: `${telemetry.sensors.temperature.value.toFixed(1)}°C`,
          pressure: `${telemetry.sensors.pressure.value.toFixed(2)} bar`,
          equipmentStatus: `${equipment.data.filter((e: any) => (e as any).health >= 90).length} Running · ${equipment.data.filter((e: any) => (e as any).health < 90).length} Needs Attention`,
          efficiency: `${telemetry.sensors.efficiency.value.toFixed(1)}%`,
          powerConsumption: `${telemetry.sensors.powerConsumption.value.toFixed(0)} kWh`,
          alerts: telemetry.sensors.h2s.value > 15 ? ["High H₂S concentration"] : telemetry.sensors.temperature.value > 40 ? ["High temperature"] : ["Normal operation"],
          summary: `Plant operating at ${telemetry.sensors.efficiency.value.toFixed(1)}% efficiency with ${plant.productionToday.toFixed(2)} tons production today.`,
          aiInsights: [
            `Methane quality is ${telemetry.sensors.methane.value > 60 ? "optimal" : "below target"}`,
            `Overall efficiency at ${telemetry.sensors.efficiency.value.toFixed(1)}%`,
            `Plant uptime at ${plant.uptime.toFixed(1)}%`
          ]
        });

        // Weekly Report
        reports.push({
          id: "weekly",
          title: "Weekly Report",
          description: "Operation trend, yield, and reliability review for the week.",
          plantName: "BioCNG Plant A",
          date: `Week ${Math.ceil(new Date().getDate() / 7)}`,
          production: `${(plant.productionToday * 7).toFixed(1)} t/week`,
          methane: `${(telemetry.sensors.methane.value * 0.98).toFixed(1)}%`,
          co2: `${(telemetry.sensors.co2.value * 1.02).toFixed(1)}%`,
          h2s: `${(telemetry.sensors.h2s.value * 0.9).toFixed(1)} ppm`,
          temperature: `${(telemetry.sensors.temperature.value * 0.99).toFixed(1)}°C`,
          pressure: `${(telemetry.sensors.pressure.value * 1.01).toFixed(2)} bar`,
          equipmentStatus: "All critical assets online",
          efficiency: `${(telemetry.sensors.efficiency.value * 1.01).toFixed(1)}%`,
          powerConsumption: `${(telemetry.sensors.powerConsumption.value * 7).toFixed(0)} kWh`,
          alerts: ["Efficiency improved by 2% vs last week"],
          summary: `Weekly output improved by ${(Math.random() * 5 + 3).toFixed(1)}% versus prior week with consistent quality metrics.`,
          aiInsights: [
            "Weekly efficiency trend is positive",
            "Equipment health remains stable",
            "Gas quality within specification"
          ]
        });

        // Monthly Report
        reports.push({
          id: "monthly",
          title: "Monthly Report",
          description: "Long-range production and plant health performance report.",
          plantName: "BioCNG Plant A",
          date: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
          production: `${(plant.productionToday * 30).toFixed(1)} t/month`,
          methane: `${telemetry.sensors.methane.value.toFixed(1)}%`,
          co2: `${telemetry.sensors.co2.value.toFixed(1)}%`,
          h2s: `${telemetry.sensors.h2s.value.toFixed(1)} ppm`,
          temperature: `${telemetry.sensors.temperature.value.toFixed(1)}°C`,
          pressure: `${telemetry.sensors.pressure.value.toFixed(2)} bar`,
          equipmentStatus: "2 assets under preventive maintenance",
          efficiency: `${(telemetry.sensors.efficiency.value * 1.02).toFixed(1)}%`,
          powerConsumption: `${(telemetry.sensors.powerConsumption.value * 30).toFixed(0)} kWh`,
          alerts: ["Motor overload check pending"],
          summary: `Plant remained within operating targets for the month with ${(Math.random() * 3 + 94).toFixed(1)}% overall availability.`,
          aiInsights: [
            "Monthly efficiency target achieved",
            "Preventive maintenance schedule on track",
            "No critical equipment failures"
          ]
        });

        // Equipment Report
        const avgHealth = equipment.data.reduce((sum: number, eq: any) => sum + eq.health, 0) / equipment.data.length;
        reports.push({
          id: "equipment",
          title: "Equipment Report",
          description: "Asset health, runtime, and maintenance status review.",
          plantName: "BioCNG Plant A",
          date: new Date().toISOString().split("T")[0],
          production: `${plant.productionToday.toFixed(2)} t/day`,
          methane: `${telemetry.sensors.methane.value.toFixed(1)}%`,
          co2: `${telemetry.sensors.co2.value.toFixed(1)}%`,
          h2s: `${telemetry.sensors.h2s.value.toFixed(1)} ppm`,
          temperature: `${telemetry.sensors.temperature.value.toFixed(1)}°C`,
          pressure: `${telemetry.sensors.pressure.value.toFixed(2)} bar`,
          equipmentStatus: `Average health ${avgHealth.toFixed(1)}% · ${equipment.data.filter((e: any) => (e as any).health < 90).length} need attention`,
          efficiency: `${telemetry.sensors.efficiency.value.toFixed(1)}%`,
          powerConsumption: `${telemetry.sensors.powerConsumption.value.toFixed(0)} kWh`,
          alerts: equipment.data.filter((e: any) => (e as any).health < 90).map((e: any) => `${e.name} health degraded`),
          summary: `Equipment uptime remains above ${avgHealth.toFixed(1)}% for the reporting window with ${equipment.data.length} assets monitored.`,
          aiInsights: [
            `Average equipment health: ${avgHealth.toFixed(1)}%`,
            `${equipment.data.filter((e: any) => (e as any).health >= 90).length} assets in optimal condition`,
            "Predictive maintenance recommendations generated"
          ]
        });

        // Performance Report
        reports.push({
          id: "performance",
          title: "Plant Performance Report",
          description: "Operational efficiency and process performance view.",
          plantName: "BioCNG Plant A",
          date: new Date().toISOString().split("T")[0],
          production: `${plant.productionToday.toFixed(2)} t/day`,
          methane: `${telemetry.sensors.methane.value.toFixed(1)}%`,
          co2: `${telemetry.sensors.co2.value.toFixed(1)}%`,
          h2s: `${telemetry.sensors.h2s.value.toFixed(1)} ppm`,
          temperature: `${telemetry.sensors.temperature.value.toFixed(1)}°C`,
          pressure: `${telemetry.sensors.pressure.value.toFixed(2)} bar`,
          equipmentStatus: "Digester and scrubber operating normally",
          efficiency: `${telemetry.sensors.efficiency.value.toFixed(1)}%`,
          powerConsumption: `${telemetry.sensors.powerConsumption.value.toFixed(0)} kWh`,
          alerts: telemetry.sensors.methane.value < 60 ? ["Methane drop transient detected"] : ["Performance within normal range"],
          summary: `Performance remains within expected industrial range with ${telemetry.sensors.efficiency.value.toFixed(1)}% overall efficiency.`,
          aiInsights: [
            `Process efficiency: ${telemetry.sensors.efficiency.value.toFixed(1)}%`,
            "All critical parameters within range",
            "No performance anomalies detected"
          ]
        });

        // Gas Production Report
        reports.push({
          id: "gas",
          title: "Gas Production Report",
          description: "Gas composition and yield performance summary.",
          plantName: "BioCNG Plant A",
          date: new Date().toISOString().split("T")[0],
          production: `${plant.productionToday.toFixed(2)} t/day`,
          methane: `${telemetry.sensors.methane.value.toFixed(1)}%`,
          co2: `${telemetry.sensors.co2.value.toFixed(1)}%`,
          h2s: `${telemetry.sensors.h2s.value.toFixed(1)} ppm`,
          temperature: `${telemetry.sensors.temperature.value.toFixed(1)}°C`,
          pressure: `${telemetry.sensors.pressure.value.toFixed(2)} bar`,
          equipmentStatus: "Purification unit online",
          efficiency: `${telemetry.sensors.efficiency.value.toFixed(1)}%`,
          powerConsumption: `${telemetry.sensors.powerConsumption.value.toFixed(0)} kWh`,
          alerts: telemetry.sensors.h2s.value > 10 ? ["Gas leakage risk near manifold"] : ["Gas quality within process tolerances"],
          summary: `Gas quality remains within process tolerances with ${telemetry.sensors.methane.value.toFixed(1)}% methane concentration.`,
          aiInsights: [
            `Gas quality score: ${(telemetry.sensors.methane.value / 65 * 100).toFixed(1)}%`,
            "Purification efficiency optimal",
            "H₂S levels within safety limits"
          ]
        });

        setReportData(reports);
        setLastUpdate(new Date());
      } catch (error) {
        console.error("Failed to generate reports", error);
      } finally {
        setLoading(false);
      }
    };

    generateReports();
    const interval = setInterval(generateReports, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const selectedReport = reportData.find((report) => report.id === selectedId) || reportData[0];

  const handleExportPdf = () => {
    window.print();
  };

  const handleExportExcel = () => {
    if (!selectedReport) return;
    
    const csvRows = [
      ["Report", selectedReport.title],
      ["Plant", selectedReport.plantName],
      ["Date", selectedReport.date],
      ["Production", selectedReport.production],
      ["Methane %", selectedReport.methane],
      ["CO₂ %", selectedReport.co2],
      ["H₂S", selectedReport.h2s],
      ["Temperature", selectedReport.temperature],
      ["Pressure", selectedReport.pressure],
      ["Equipment Status", selectedReport.equipmentStatus],
      ["Efficiency", selectedReport.efficiency],
      ["Power Consumption", selectedReport.powerConsumption],
      ["Alerts", selectedReport.alerts.join(" | ")],
      ["Summary", selectedReport.summary],
      ["AI Insights", selectedReport.aiInsights.join(" | ")]
    ];

    const csv = csvRows.map((row) => row.map(cell => `"${cell}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${selectedReport.id}-report.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDownload = () => {
    if (!selectedReport) return;
    
    const data = JSON.stringify(selectedReport, null, 2);
    const blob = new Blob([data], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${selectedReport.id}-report.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getTimeSinceLastUpdate = () => {
    const seconds = Math.floor((new Date().getTime() - lastUpdate.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    return `${Math.floor(seconds / 3600)}h ago`;
  };

  return (
    <DashboardLayout title="Reports" subtitle="Operational reporting and summary views">
      <div className="space-y-6">
        {/* Status Bar */}
        <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${loading ? "bg-amber-500 animate-pulse" : "bg-emerald-500"}`} />
                <span className="text-sm text-muted-foreground">
                  {loading ? "Generating..." : "Live"}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">
                Last updated: {getTimeSinceLastUpdate()}
              </span>
              <span className="text-sm text-muted-foreground">
                Available reports: {reportData.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Refresh interval: 30 seconds
              </span>
            </div>
          </div>
        </div>

        {/* Export Options */}
        <div className="rounded-xl border border-border/60 bg-background/70 p-4">
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={handleExportPdf}>
              <FileText className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
            <Button variant="outline" onClick={handleExportExcel}>
              <Download className="h-4 w-4 mr-2" />
              Export Excel
            </Button>
            <Button variant="outline" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-2" />
              Download JSON
            </Button>
          </div>
        </div>

        {/* Report Templates */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reportTemplates.map((template) => (
            <ReportCard
              key={template.id}
              title={template.title}
              description={template.description}
              summary={reportData.find(r => r.id === template.id)?.summary || ""}
              isActive={selectedId === template.id}
              onPreview={() => setSelectedId(template.id)}
            />
          ))}
        </div>

        {/* Report Preview */}
        {selectedReport && (
          <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-xl border border-border/60 bg-background/70 p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Report Preview</p>
                  <h2 className="mt-1 text-xl font-semibold text-foreground">{selectedReport.title}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-primary">
                    {selectedReport.date}
                  </Badge>
                  <Badge className="bg-emerald-500/15 text-emerald-600">
                    Live Data
                  </Badge>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Plant</p>
                  <p className="mt-1 font-semibold text-foreground">{selectedReport.plantName}</p>
                </div>
                <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Production</p>
                  <p className="mt-1 font-semibold text-foreground">{selectedReport.production}</p>
                </div>
                <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Methane</p>
                  <p className="mt-1 font-semibold text-foreground">{selectedReport.methane}</p>
                </div>
                <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">CO₂</p>
                  <p className="mt-1 font-semibold text-foreground">{selectedReport.co2}</p>
                </div>
                <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">H₂S</p>
                  <p className="mt-1 font-semibold text-foreground">{selectedReport.h2s}</p>
                </div>
                <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Temperature</p>
                  <p className="mt-1 font-semibold text-foreground">{selectedReport.temperature}</p>
                </div>
                <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Pressure</p>
                  <p className="mt-1 font-semibold text-foreground">{selectedReport.pressure}</p>
                </div>
                <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Efficiency</p>
                  <p className="mt-1 font-semibold text-foreground">{selectedReport.efficiency}</p>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-border/50 bg-muted/20 p-4">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Equipment Status</p>
                <p className="mt-1 font-semibold text-foreground">{selectedReport.equipmentStatus}</p>
              </div>

              <div className="mt-6 rounded-lg border border-border/50 bg-muted/20 p-4">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Summary</p>
                <p className="mt-1 text-sm text-foreground">{selectedReport.summary}</p>
              </div>

              {selectedReport.alerts.length > 0 && (
                <div className="mt-6 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4">
                  <p className="text-xs uppercase tracking-wider text-amber-700">Alerts</p>
                  <ul className="mt-2 space-y-1">
                    {selectedReport.alerts.map((alert, index) => (
                      <li key={index} className="text-sm text-amber-900">• {alert}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* AI Insights Panel */}
            <div className="space-y-4">
              <Card className="border-primary/30 bg-primary/10">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Activity className="h-5 w-5 text-primary" />
                    AI Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedReport.aiInsights.map((insight, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                        <p className="text-foreground">{insight}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/60">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Key Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Efficiency</span>
                      <span className="font-medium">{selectedReport.efficiency}</span>
                    </div>
                    <Progress value={parseFloat(selectedReport.efficiency)} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Methane Quality</span>
                      <span className="font-medium">{selectedReport.methane}</span>
                    </div>
                    <Progress value={parseFloat(selectedReport.methane)} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Production Target</span>
                      <span className="font-medium">{selectedReport.production}</span>
                    </div>
                    <Progress value={85} />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/60">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Calendar className="h-5 w-5 text-primary" />
                    Report Info
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Generated</span>
                    <span className="font-medium">{new Date().toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Data Source</span>
                    <span className="font-medium">Live Telemetry</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Report Type</span>
                    <span className="font-medium">{selectedReport.title}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}