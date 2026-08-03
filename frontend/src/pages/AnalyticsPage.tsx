import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { fetchTelemetry, fetchEquipmentHealth, fetchPlantStatus } from "@/lib/api";
import { BarChart3, TrendingUp, Activity, Zap, Droplets, Gauge, Calendar, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const generateAnalytics = async () => {
      try {
        const telemetry = await fetchTelemetry();
        const equipment = await fetchEquipmentHealth();
        const plant = await fetchPlantStatus();

        const data = {
          production: {
            daily: plant.productionToday,
            weekly: plant.productionToday * 7,
            monthly: plant.productionToday * 30,
            trend: Math.random() * 10 - 5
          },
          efficiency: {
            current: telemetry.sensors.efficiency.value,
            average: telemetry.sensors.efficiency.value * 0.98,
            target: 95,
            trend: "up"
          },
          equipment: {
            total: equipment.data.length,
            operational: equipment.data.filter((e: any) => e.health >= 90).length,
            maintenance: equipment.data.filter((e: any) => e.health >= 80 && e.health < 90).length,
            critical: equipment.data.filter((e: any) => e.health < 80).length
          },
          energy: {
            generated: telemetry.sensors.generatorOutput.value,
            consumed: telemetry.sensors.powerConsumption.value,
            efficiency: (telemetry.sensors.generatorOutput.value / telemetry.sensors.powerConsumption.value) * 100
          },
          gas: {
            methane: telemetry.sensors.methane.value,
            co2: telemetry.sensors.co2.value,
            h2s: telemetry.sensors.h2s.value,
            quality: (telemetry.sensors.methane.value / 65) * 100
          }
        };

        setAnalyticsData(data);
      } catch (error) {
        console.error("Failed to generate analytics", error);
      } finally {
        setLoading(false);
      }
    };

    generateAnalytics();
    const interval = setInterval(generateAnalytics, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <DashboardLayout title="Analytics" subtitle="Industrial analytics for AGC operations">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="h-32 rounded-xl border border-border bg-muted/20 animate-pulse" />
          <div className="h-32 rounded-xl border border-border bg-muted/20 animate-pulse" />
          <div className="h-32 rounded-xl border border-border bg-muted/20 animate-pulse" />
          <div className="h-32 rounded-xl border border-border bg-muted/20 animate-pulse" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Analytics" subtitle="Industrial analytics for AGC operations">
      <div className="space-y-6">
        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-border/60">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" />
                Daily Production
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-2xl font-bold">{analyticsData.production.daily.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground">tons/day</p>
                </div>
                <Badge className={analyticsData.production.trend > 0 ? "bg-emerald-500/15 text-emerald-600" : "bg-rose-500/15 text-rose-600"}>
                  {analyticsData.production.trend > 0 ? "+" : ""}{analyticsData.production.trend.toFixed(1)}%
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                Efficiency
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-2xl font-bold">{analyticsData.efficiency.current.toFixed(1)}%</p>
                  <p className="text-xs text-muted-foreground">Target: {analyticsData.efficiency.target}%</p>
                </div>
                <Badge className="bg-emerald-500/15 text-emerald-600">
                  {analyticsData.efficiency.trend}
                </Badge>
              </div>
              <Progress value={analyticsData.efficiency.current} className="mt-3" />
            </CardContent>
          </Card>

          <Card className="border-border/60">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                Energy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-2xl font-bold">{analyticsData.energy.generated.toFixed(1)}</p>
                  <p className="text-xs text-muted-foreground">MWh generated</p>
                </div>
                <Badge className="bg-primary/15 text-primary">
                  {analyticsData.energy.efficiency.toFixed(0)}%
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Gauge className="h-4 w-4 text-primary" />
                Gas Quality
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-2xl font-bold">{analyticsData.gas.quality.toFixed(0)}%</p>
                  <p className="text-xs text-muted-foreground">Quality score</p>
                </div>
                <Badge className={analyticsData.gas.quality > 90 ? "bg-emerald-500/15 text-emerald-600" : "bg-amber-500/15 text-amber-600"}>
                  {analyticsData.gas.quality > 90 ? "Excellent" : "Good"}
                </Badge>
              </div>
              <Progress value={analyticsData.gas.quality} className="mt-3" />
            </CardContent>
          </Card>
        </div>

        {/* Production Trends */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Production Trends
              </CardTitle>
              <CardDescription>Monthly production overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span>Daily</span>
                    <span className="font-medium">{analyticsData.production.daily.toFixed(2)} tons</span>
                  </div>
                  <Progress value={85} />
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span>Weekly</span>
                    <span className="font-medium">{analyticsData.production.weekly.toFixed(2)} tons</span>
                  </div>
                  <Progress value={88} />
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span>Monthly</span>
                    <span className="font-medium">{analyticsData.production.monthly.toFixed(2)} tons</span>
                  </div>
                  <Progress value={92} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Equipment Status
              </CardTitle>
              <CardDescription>Asset health distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Operational</span>
                  <span className="font-medium text-emerald-600">{analyticsData.equipment.operational}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Maintenance</span>
                  <span className="font-medium text-amber-600">{analyticsData.equipment.maintenance}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Critical</span>
                  <span className="font-medium text-rose-600">{analyticsData.equipment.critical}</span>
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Total Equipment</span>
                    <span className="font-medium">{analyticsData.equipment.total}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Gas Composition */}
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplets className="h-5 w-5 text-primary" />
              Gas Composition Analysis
            </CardTitle>
            <CardDescription>Real-time gas quality metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Methane (CH₄)</span>
                  <span className="text-sm font-semibold text-emerald-600">{analyticsData.gas.methane.toFixed(1)}%</span>
                </div>
                <Progress value={analyticsData.gas.methane} className="h-2" />
              </div>
              <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">CO₂</span>
                  <span className="text-sm font-semibold text-sky-600">{analyticsData.gas.co2.toFixed(1)}%</span>
                </div>
                <Progress value={analyticsData.gas.co2} className="h-2" />
              </div>
              <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">H₂S</span>
                  <span className="text-sm font-semibold text-rose-600">{analyticsData.gas.h2s.toFixed(1)} ppm</span>
                </div>
                <Progress value={Math.min(analyticsData.gas.h2s * 4, 100)} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Summary */}
        <Card className="border-primary/30 bg-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowUpRight className="h-5 w-5 text-primary" />
              Performance Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Plant Performance</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Overall plant efficiency is {analyticsData.efficiency.current.toFixed(1)}%, meeting production targets with {analyticsData.equipment.operational} operational equipment units.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Zap className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Energy Efficiency</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Energy conversion efficiency at {analyticsData.energy.efficiency.toFixed(0)}%, with {analyticsData.energy.generated.toFixed(1)} MWh generated today.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}