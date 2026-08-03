import KpiCard from "@/components/dashboard/KpiCard";
import {
  CheckCircle2,
  XCircle,
  Wrench,
  HeartPulse,
} from "lucide-react";

interface EquipmentKpiProps {
  running: number;
  offline: number;
  maintenance: number;
  health: number;
}

export default function EquipmentKpi({
  running,
  offline,
  maintenance,
  health,
}: EquipmentKpiProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <KpiCard
        title="Running"
        value={running.toString()}
        subtitle="Equipment Online"
        status="normal"
        icon={<CheckCircle2 className="h-6 w-6 text-green-500" />}
      />

      <KpiCard
        title="Offline"
        value={offline.toString()}
        subtitle="Needs Attention"
        status="critical"
        icon={<XCircle className="h-6 w-6 text-red-500" />}
      />

      <KpiCard
        title="Maintenance"
        value={maintenance.toString()}
        subtitle="Scheduled"
        status="warning"
        icon={<Wrench className="h-6 w-6 text-yellow-500" />}
      />

      <KpiCard
        title="Overall Health"
        value={`${health}%`}
        subtitle="Plant Equipment"
        status="normal"
        icon={<HeartPulse className="h-6 w-6 text-blue-500" />}
      />

    </div>
  );
}
