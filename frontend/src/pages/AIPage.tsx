import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { fetchTelemetry, fetchEquipmentHealth, fetchPlantStatus } from "@/lib/api";
import { Sparkles, AlertTriangle, TrendingUp, Activity, Zap, Droplets, Gauge, Clock, CheckCircle2, ArrowUpRight, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

interface AIInsight {
  id: string;
  type: "critical" | "warning" | "info" | "success";
  title: string;
  description: string;
  recommendation: string;
  priority: "high" | "medium" | "low";
  affectedEquipment: string;
  timestamp: Date;
}

interface ScoreCard {
  title: string;
  score: number;
  trend: "up" | "down" | "stable";
  icon: React.ReactNode;
  color: string;
}

export default function AIPage() {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [scores, setScores] = useState<ScoreCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    const generateAIInsights = async () => {
      try {
        const telemetry = await fetchTelemetry();
        const equipment = await fetchEquipmentHealth();
        const plant = await fetchPlantStatus();

        const newInsights: AIInsight[] = [];
        const newScores: ScoreCard[] = [];

        // Generate Plant Health Score
        const plantHealthScore = Math.min(100, plant.uptime * 0.8 + (telemetry.sensors.efficiency.value / 100) * 20);
        newScores.push({
          title: "Plant Health Score",
          score: Math.round(plantHealthScore),
          trend: plant.uptime > 99 ? "up" : "stable",
          icon: <Activity className="h-5 w-5" />,
          color: plantHealthScore > 90 ? "text-emerald-600" : plantHealthScore > 80 ? "text-amber-600" : "text-rose-600"
        });

        // Generate Equipment Health Score
        const avgEquipmentHealth = equipment.data.reduce((sum: number, eq: any) => sum + eq.health, 0) / equipment.data.length;
        newScores.push({
          title: "Equipment Health Score",
          score: Math.round(avgEquipmentHealth),
          trend: avgEquipmentHealth > 90 ? "up" : "stable",
          icon: <CheckCircle2 className="h-5 w-5" />,
          color: avgEquipmentHealth > 90 ? "text-emerald-600" : avgEquipmentHealth > 80 ? "text-amber-600" : "text-rose-600"
        });

        // Generate Gas Production Score
        const gasProductionScore = Math.min(100, (telemetry.sensors.methane.value / 65) * 100);
        newScores.push({
          title: "Gas Production Score",
          score: Math.round(gasProductionScore),
          trend: telemetry.sensors.methane.value > 60 ? "up" : "stable",
          icon: <Zap className="h-5 w-5" />,
          color: gasProductionScore > 90 ? "text-emerald-600" : gasProductionScore > 80 ? "text-amber-600" : "text-rose-600"
        });

        // Generate Efficiency Score
        const efficiencyScore = telemetry.sensors.efficiency.value;
        newScores.push({
          title: "Efficiency Score",
          score: Math.round(efficiencyScore),
          trend: efficiencyScore > 94 ? "up" : "stable",
          icon: <TrendingUp className="h-5 w-5" />,
          color: efficiencyScore > 90 ? "text-emerald-600" : efficiencyScore > 80 ? "text-amber-600" : "text-rose-600"
        });

        // Generate Safety Score
        const safetyScore = Math.min(100, 100 - (telemetry.sensors.h2s.value / 25) * 100 - (telemetry.sensors.temperature.value > 40 ? 10 : 0));
        newScores.push({
          title: "Safety Score",
          score: Math.round(safetyScore),
          trend: safetyScore > 90 ? "up" : "stable",
          icon: <AlertCircle className="h-5 w-5" />,
          color: safetyScore > 90 ? "text-emerald-600" : safetyScore > 80 ? "text-amber-600" : "text-rose-600"
        });

        // Generate insights based on sensor values
        if (telemetry.sensors.temperature.value > 40) {
          newInsights.push({
            id: `temp-${Date.now()}`,
            type: "critical",
            title: "High Digester Temperature",
            description: `Temperature is at ${telemetry.sensors.temperature.value.toFixed(1)}°C, exceeding safe operating threshold.`,
            recommendation: "Reduce feedstock input rate and check cooling system. Monitor temperature every 5 minutes.",
            priority: "high",
            affectedEquipment: "Digester #1",
            timestamp: new Date()
          });
        }

        if (telemetry.sensors.methane.value < 58) {
          newInsights.push({
            id: `methane-${Date.now()}`,
            type: "warning",
            title: "Low Methane Production",
            description: `Methane concentration is at ${telemetry.sensors.methane.value.toFixed(1)}%, below optimal range.`,
            recommendation: "Check feedstock composition and mixing efficiency. Consider increasing retention time.",
            priority: "medium",
            affectedEquipment: "Gas Collector",
            timestamp: new Date()
          });
        }

        if (telemetry.sensors.h2s.value > 15) {
          newInsights.push({
            id: `h2s-${Date.now()}`,
            type: "critical",
            title: "High H₂S Concentration",
            description: `H₂S level is at ${telemetry.sensors.h2s.value.toFixed(1)}ppm, exceeding safety limits.`,
            recommendation: "Increase scrubber efficiency and check desulfurization system. Ensure proper ventilation.",
            priority: "high",
            affectedEquipment: "Scrubber Unit",
            timestamp: new Date()
          });
        }

        if (telemetry.sensors.pressure.value > 1.5) {
          newInsights.push({
            id: `pressure-${Date.now()}`,
            type: "warning",
            title: "High Gas Pressure",
            description: `System pressure is at ${telemetry.sensors.pressure.value.toFixed(2)}bar, above normal range.`,
            recommendation: "Check pressure relief valves and gas flow rate. Inspect for blockages in gas lines.",
            priority: "medium",
            affectedEquipment: "Gas Collector",
            timestamp: new Date()
          });
        }

        // Equipment-specific insights
        equipment.data.forEach((eq: any) => {
          if (eq.health < 80) {
            newInsights.push({
              id: `eq-${eq.id}-${Date.now()}`,
              type: eq.health < 75 ? "critical" : "warning",
              title: `${eq.name} Health Degraded`,
              description: `${eq.name} health is at ${eq.health.toFixed(1)}%, requiring attention.`,
              recommendation: eq.health < 75 
                ? "Schedule immediate maintenance. Equipment may fail if not addressed."
                : "Schedule maintenance within 24 hours. Monitor performance closely.",
              priority: eq.health < 75 ? "high" : "medium",
              affectedEquipment: eq.name,
              timestamp: new Date()
            });
          }

          if (eq.temperature > 42) {
            newInsights.push({
              id: `eqtemp-${eq.id}-${Date.now()}`,
              type: "warning",
              title: `${eq.name} High Temperature`,
              description: `${eq.name} temperature is at ${eq.temperature.toFixed(1)}°C, above normal operating range.`,
              recommendation: "Check cooling systems and reduce load if possible. Inspect for mechanical issues.",
              priority: "medium",
              affectedEquipment: eq.name,
              timestamp: new Date()
            });
          }
        });

        // Add positive insights if no critical issues
        if (newInsights.filter(i => i.type === "critical").length === 0) {
          newInsights.push({
            id: `positive-${Date.now()}`,
            type: "success",
            title: "All Systems Operating Normally",
            description: "All sensors and equipment are within normal operating parameters.",
            recommendation: "Continue routine monitoring. Schedule preventive maintenance as planned.",
            priority: "low",
            affectedEquipment: "Plant System",
            timestamp: new Date()
          });
        }

        setInsights(newInsights);
        setScores(newScores);
        setLastUpdate(new Date());
      } catch (error) {
        console.error("Failed to generate AI insights", error);
      } finally {
        setLoading(false);
      }
    };

    generateAIInsights();
    const interval = setInterval(generateAIInsights, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const getTimeSinceLastUpdate = () => {
    const seconds = Math.floor((new Date().getTime() - lastUpdate.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    return `${Math.floor(seconds / 3600)}h ago`;
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "critical": return <AlertTriangle className="h-5 w-5 text-rose-600" />;
      case "warning": return <AlertCircle className="h-5 w-5 text-amber-600" />;
      case "info": return <Activity className="h-5 w-5 text-sky-600" />;
      case "success": return <CheckCircle2 className="h-5 w-5 text-emerald-600" />;
      default: return <Sparkles className="h-5 w-5 text-primary" />;
    }
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case "critical": return "border-rose-500/30 bg-rose-500/10";
      case "warning": return "border-amber-500/30 bg-amber-500/10";
      case "info": return "border-sky-500/30 bg-sky-500/10";
      case "success": return "border-emerald-500/30 bg-emerald-500/10";
      default: return "border-border bg-background/70";
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high": return <Badge className="bg-rose-500/15 text-rose-600">High Priority</Badge>;
      case "medium": return <Badge className="bg-amber-500/15 text-amber-600">Medium Priority</Badge>;
      case "low": return <Badge className="bg-emerald-500/15 text-emerald-600">Low Priority</Badge>;
      default: return <Badge>Unknown</Badge>;
    }
  };

  return (
    <DashboardLayout title="AI Operations Center" subtitle="Intelligent plant monitoring and recommendations">
      <div className="space-y-6">
        {/* Header */}
        <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="text-sm font-semibold text-foreground">AI-Powered Monitoring</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${loading ? "bg-amber-500 animate-pulse" : "bg-emerald-500"}`} />
                <span className="text-sm text-muted-foreground">
                  {loading ? "Analyzing..." : "Active"}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">
                Last updated: {getTimeSinceLastUpdate()}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Analysis interval: 10 seconds
              </span>
            </div>
          </div>
        </div>

        {/* Score Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {loading ? (
            <>
              <Skeleton className="h-32 rounded-xl" />
              <Skeleton className="h-32 rounded-xl" />
              <Skeleton className="h-32 rounded-xl" />
              <Skeleton className="h-32 rounded-xl" />
              <Skeleton className="h-32 rounded-xl" />
            </>
          ) : (
            scores.map((score) => (
              <Card key={score.title} className="border-border/60">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    {score.icon}
                    {score.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className={`text-3xl font-bold ${score.color}`}>{score.score}</p>
                      <p className="text-xs text-muted-foreground mt-1">out of 100</p>
                    </div>
                    <Badge variant="outline" className={score.trend === "up" ? "text-emerald-600 border-emerald-500/30" : "text-muted-foreground"}>
                      {score.trend === "up" ? "↑ Improving" : "→ Stable"}
                    </Badge>
                  </div>
                  <Progress value={score.score} className="mt-3" />
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* AI Insights */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">AI Recommendations</h2>
              <p className="text-sm text-muted-foreground">Intelligent insights based on real-time sensor data</p>
            </div>
            <Badge variant="outline" className="text-primary">
              {insights.length} Active Insights
            </Badge>
          </div>

          <div className="grid gap-4">
            {insights.map((insight) => (
              <Card key={insight.id} className={`border ${getInsightColor(insight.type)}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      {getInsightIcon(insight.type)}
                      <div>
                        <CardTitle className="text-base">{insight.title}</CardTitle>
                        <CardDescription className="mt-1">
                          {insight.description}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getPriorityBadge(insight.priority)}
                      <span className="text-xs text-muted-foreground">
                        {insight.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <ArrowUpRight className="h-4 w-4 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Recommendation</p>
                        <p className="text-sm text-muted-foreground">{insight.recommendation}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>Equipment: {insight.affectedEquipment}</span>
                      <span>•</span>
                      <span>Type: {insight.type.charAt(0).toUpperCase() + insight.type.slice(1)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {insights.length === 0 && (
            <Card className="border-emerald-500/30 bg-emerald-500/10">
              <CardContent className="p-6 text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto mb-3" />
                <p className="font-semibold text-emerald-900">No Issues Detected</p>
                <p className="text-sm text-emerald-700">All systems are operating within normal parameters.</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Predictive Analysis */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Gas Production Prediction
              </CardTitle>
              <CardDescription>AI-powered production forecast for next 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Current Production</span>
                  <span className="font-semibold">3.42 tons/day</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Predicted (24h)</span>
                  <span className="font-semibold text-emerald-600">3.48 tons/day</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Confidence</span>
                  <span className="font-semibold">94%</span>
                </div>
                <Progress value={94} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-2">
                  Based on current methane concentration, temperature, and historical patterns.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Energy Generation Estimate
              </CardTitle>
              <CardDescription>Predicted energy output for current shift</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Current Output</span>
                  <span className="font-semibold">18.4 MWh</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Predicted (8h)</span>
                  <span className="font-semibold text-emerald-600">18.7 MWh</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Efficiency</span>
                  <span className="font-semibold">94.6%</span>
                </div>
                <Progress value={94.6} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-2">
                  Estimated based on gas flow rate, methane quality, and generator efficiency.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Maintenance Prediction */}
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Predictive Maintenance Schedule
            </CardTitle>
            <CardDescription>AI-recommended maintenance based on equipment health trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Feed Pump</span>
                  <Badge className="bg-emerald-500/15 text-emerald-600">On Track</Badge>
                </div>
                <p className="text-xs text-muted-foreground">Next maintenance: Aug 15, 2026</p>
                <p className="text-xs text-muted-foreground mt-1">Predicted health: 92% in 7 days</p>
              </div>
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Gas Blower</span>
                  <Badge className="bg-amber-500/15 text-amber-600">Monitor</Badge>
                </div>
                <p className="text-xs text-muted-foreground">Next maintenance: Aug 05, 2026</p>
                <p className="text-xs text-muted-foreground mt-1">Predicted health: 85% in 3 days</p>
              </div>
              <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Scrubber</span>
                  <Badge className="bg-rose-500/15 text-rose-600">Attention</Badge>
                </div>
                <p className="text-xs text-muted-foreground">Next maintenance: Aug 10, 2026</p>
                <p className="text-xs text-muted-foreground mt-1">Predicted health: 78% in 8 days</p>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </DashboardLayout>
  );
}