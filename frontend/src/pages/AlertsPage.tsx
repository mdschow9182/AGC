import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatusBadge } from "@/components/status/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { fetchAlerts } from "@/lib/api";
import { Activity, AlertTriangle, Bell, CheckCircle2, Clock, Filter, Search, Download, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface AlertItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  sensor: string;
  equipment: string;
  severity: "Critical" | "Warning" | "Information";
  level: "High" | "Medium" | "Low";
  status: "Open" | "Acknowledged" | "Resolved";
  type: "Gas" | "Mechanical" | "Electrical" | "Maintenance";
  value?: number;
  unit?: string;
}

const severityFilters = ["All", "Critical", "Warning", "Information"] as const;
const statusFilters = ["All", "Open", "Acknowledged", "Resolved"] as const;
const typeFilters = ["All", "Gas", "Mechanical", "Electrical", "Maintenance"] as const;

type SeverityFilter = (typeof severityFilters)[number];
type StatusFilter = (typeof statusFilters)[number];
type TypeFilter = (typeof typeFilters)[number];

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("All");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("All");
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    const loadAlerts = async () => {
      try {
        const response = await fetchAlerts();
        setAlerts(response.data);
        setLastUpdate(new Date());
      } catch (error) {
        console.error("Failed to load alerts", error);
      } finally {
        setLoading(false);
      }
    };

    loadAlerts();
    const interval = setInterval(loadAlerts, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const visibleAlerts = alerts.filter((alert) => {
    const matchesSearch = [alert.title, alert.description, alert.equipment, alert.sensor]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesSeverity = severityFilter === "All" || alert.severity === severityFilter;
    const matchesStatus = statusFilter === "All" || alert.status === statusFilter;
    const matchesType = typeFilter === "All" || alert.type === typeFilter;

    return matchesSearch && matchesSeverity && matchesStatus && matchesType;
  });

  const acknowledgeAlert = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:4000/api/alerts/${id}/acknowledge`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ acknowledgedBy: 'Operator' })
      });
      
      if (response.ok) {
        setAlerts((prev) => prev.map((alert) => (alert.id === id ? { ...alert, status: "Acknowledged" } : alert)));
      }
    } catch (error) {
      console.error("Failed to acknowledge alert", error);
      // Optimistic update
      setAlerts((prev) => prev.map((alert) => (alert.id === id ? { ...alert, status: "Acknowledged" } : alert)));
    }
  };

  const resolveAlert = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:4000/api/alerts/${id}/resolve`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resolvedBy: 'Operator' })
      });
      
      if (response.ok) {
        setAlerts((prev) => prev.map((alert) => (alert.id === id ? { ...alert, status: "Resolved" } : alert)));
      }
    } catch (error) {
      console.error("Failed to resolve alert", error);
      // Optimistic update
      setAlerts((prev) => prev.map((alert) => (alert.id === id ? { ...alert, status: "Resolved" } : alert)));
    }
  };

  const handleRefresh = () => {
    setLoading(true);
    loadAlerts();
  };

  const handleExportCSV = () => {
    const headers = ["ID", "Title", "Description", "Severity", "Status", "Type", "Equipment", "Timestamp"];
    const rows = visibleAlerts.map(a => [
      a.id,
      a.title,
      a.description,
      a.severity,
      a.status,
      a.type,
      a.equipment,
      a.timestamp
    ]);
    
    const csv = [headers.join(","), ...rows.map(r => r.map(cell => `"${cell}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `alerts-export-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getTimeSinceLastUpdate = () => {
    const seconds = Math.floor((new Date().getTime() - lastUpdate.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    return `${Math.floor(seconds / 3600)}h ago`;
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "Critical": return <AlertTriangle className="h-4 w-4 text-rose-600" />;
      case "Warning": return <Bell className="h-4 w-4 text-amber-600" />;
      case "Information": return <Activity className="h-4 w-4 text-sky-600" />;
      default: return <Activity className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical": return "border-rose-500/30 bg-rose-500/10";
      case "Warning": return "border-amber-500/30 bg-amber-500/10";
      case "Information": return "border-sky-500/30 bg-sky-500/10";
      default: return "border-border bg-background/70";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Open": return <Badge className="bg-rose-500/15 text-rose-600">Open</Badge>;
      case "Acknowledged": return <Badge className="bg-amber-500/15 text-amber-600">Acknowledged</Badge>;
      case "Resolved": return <Badge className="bg-emerald-500/15 text-emerald-600">Resolved</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  return (
    <DashboardLayout title="Alerts" subtitle="Industrial alert management and incident response">
      <div className="space-y-6">
        {/* Status Bar */}
        <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${loading ? "bg-amber-500 animate-pulse" : "bg-emerald-500"}`} />
                <span className="text-sm text-muted-foreground">
                  {loading ? "Loading..." : "Live"}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">
                Last updated: {getTimeSinceLastUpdate()}
              </span>
              <span className="text-sm text-muted-foreground">
                Total alerts: {alerts.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleRefresh}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm" onClick={handleExportCSV}>
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid gap-3 md:grid-cols-4">
          <Card className="border-rose-500/30 bg-rose-500/10">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">Critical</p>
                  <p className="mt-1 text-2xl font-semibold text-rose-600">{alerts.filter((alert) => alert.severity === "Critical").length}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-rose-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-amber-500/30 bg-amber-500/10">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">Warning</p>
                  <p className="mt-1 text-2xl font-semibold text-amber-600">{alerts.filter((alert) => alert.severity === "Warning").length}</p>
                </div>
                <Bell className="h-8 w-8 text-amber-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-sky-500/30 bg-sky-500/10">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">Information</p>
                  <p className="mt-1 text-2xl font-semibold text-sky-600">{alerts.filter((alert) => alert.severity === "Information").length}</p>
                </div>
                <Activity className="h-8 w-8 text-sky-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-emerald-500/30 bg-emerald-500/10">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">Resolved</p>
                  <p className="mt-1 text-2xl font-semibold text-emerald-600">{alerts.filter((alert) => alert.status === "Resolved").length}</p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-border/60">
          <CardContent className="p-4">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-end">
              <div className="flex-1">
                <label className="mb-2 block text-sm text-muted-foreground">Search alerts</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    value={search} 
                    onChange={(event) => setSearch(event.target.value)} 
                    placeholder="Search by equipment, sensor, or description" 
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-4">
                <div>
                  <label className="mb-2 block text-sm text-muted-foreground">Severity</label>
                  <select 
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" 
                    value={severityFilter} 
                    onChange={(event) => setSeverityFilter(event.target.value as SeverityFilter)}
                  >
                    {severityFilters.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm text-muted-foreground">Status</label>
                  <select 
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" 
                    value={statusFilter} 
                    onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
                  >
                    {statusFilters.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm text-muted-foreground">Type</label>
                  <select 
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" 
                    value={typeFilter} 
                    onChange={(event) => setTypeFilter(event.target.value as TypeFilter)}
                  >
                    {typeFilters.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Filter className="h-4 w-4" />
                    <span>{visibleAlerts.length} alerts</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alert List */}
        <div className="grid gap-4">
          {visibleAlerts.map((alert) => (
            <Card key={alert.id} className={`border ${getSeverityColor(alert.severity)}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    {getSeverityIcon(alert.severity)}
                    <div className="flex-1">
                      <CardTitle className="text-base">{alert.title}</CardTitle>
                      <CardDescription className="mt-1">
                        {alert.description}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(alert.status)}
                    <span className="text-xs text-muted-foreground">
                      {new Date(alert.timestamp).toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Equipment:</span>
                      <span className="font-medium">{alert.equipment}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Sensor:</span>
                      <span className="font-medium">{alert.sensor}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Type:</span>
                      <span className="font-medium">{alert.type}</span>
                    </div>
                    {alert.value && (
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">Value:</span>
                        <span className="font-medium">{alert.value.toFixed(2)} {alert.unit}</span>
                      </div>
                    )}
                  </div>
                  
                  {alert.status === "Open" && (
                    <div className="flex gap-2 pt-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => acknowledgeAlert(alert.id)}
                      >
                        Acknowledge
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => resolveAlert(alert.id)}
                      >
                        Resolve
                      </Button>
                    </div>
                  )}
                  
                  {alert.status === "Acknowledged" && (
                    <div className="flex gap-2 pt-2">
                      <Button 
                        size="sm"
                        onClick={() => resolveAlert(alert.id)}
                      >
                        Resolve
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {visibleAlerts.length === 0 && (
          <Card className="border-border/60">
            <CardContent className="p-8 text-center">
              <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No alerts match your search criteria.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}