import KpiCard from "@/components/dashboard/KpiCard";
import {
  Package,
  Database,
  Droplets,
  Activity,
} from "lucide-react";

interface FeedstockKpiProps {
  todayFeed: number;
  storageLevel: number;
  moisture: number;
  feedRate: number;
}

export default function FeedstockKpi({
  todayFeed,
  storageLevel,
  moisture,
  feedRate,
}: FeedstockKpiProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <KpiCard
        title="Today's Feed"
        value={`${todayFeed} kg`}
        subtitle="Feed Added Today"
        status="normal"
        icon={<Package className="h-6 w-6 text-green-500" />}
      />

      <KpiCard
        title="Storage Level"
        value={`${storageLevel}%`}
        subtitle="Available Feedstock"
        status="normal"
        icon={<Database className="h-6 w-6 text-blue-500" />}
      />

      <KpiCard
        title="Moisture"
        value={`${moisture}%`}
        subtitle="Current Moisture"
        status="normal"
        icon={<Droplets className="h-6 w-6 text-cyan-500" />}
      />

      <KpiCard
        title="Feed Rate"
        value={`${feedRate} kg/hr`}
        subtitle="Current Feeding"
        status="normal"
        icon={<Activity className="h-6 w-6 text-orange-500" />}
      />

    </div>
  );
}