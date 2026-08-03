import { Calendar, Clock, Cpu, Gauge, Thermometer, Zap } from "lucide-react";
import EquipmentHealthBar from "./EquipmentHealthBar";
import EquipmentStatusBadge from "./EquipmentStatusBadge";
import type { Equipment } from "@/data/equipment";

interface EquipmentCardProps {
  equipment: Equipment;
}

export default function EquipmentCard({ equipment }: EquipmentCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-3">
            <Cpu className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">{equipment.name}</h3>
            <p className="text-sm text-muted-foreground">Industrial Equipment</p>
          </div>
        </div>
        <EquipmentStatusBadge status={equipment.status} />
      </div>

      <div className="mt-6 grid gap-3">
        <div className="flex justify-between"><div className="flex items-center gap-2 text-muted-foreground"><Thermometer className="h-4 w-4" />Temperature</div><span className="font-semibold">{equipment.temperature}°C</span></div>
        <div className="flex justify-between"><div className="flex items-center gap-2 text-muted-foreground"><Zap className="h-4 w-4" />Voltage</div><span className="font-semibold">{equipment.voltage} V</span></div>
        <div className="flex justify-between"><div className="flex items-center gap-2 text-muted-foreground"><Zap className="h-4 w-4" />Current</div><span className="font-semibold">{equipment.current} A</span></div>
        <div className="flex justify-between"><div className="flex items-center gap-2 text-muted-foreground"><Gauge className="h-4 w-4" />Power</div><span className="font-semibold">{equipment.power} W</span></div>
        <div className="flex justify-between"><div className="flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4" />Running Hours</div><span className="font-semibold">{equipment.runningHours}</span></div>
        <div className="flex justify-between"><div className="flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4" />Efficiency</div><span className="font-semibold">{equipment.efficiency}%</span></div>
        <div className="flex justify-between"><div className="flex items-center gap-2 text-muted-foreground"><Calendar className="h-4 w-4" />Last Maintenance</div><span className="font-semibold">{equipment.lastMaintenance}</span></div>
        <div className="flex justify-between"><div className="flex items-center gap-2 text-muted-foreground"><Calendar className="h-4 w-4" />Next Maintenance</div><span className="font-semibold">{equipment.nextMaintenance}</span></div>
        <div className="flex justify-between"><div className="flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4" />Last Updated</div><span className="font-semibold">{equipment.lastUpdated}</span></div>
      </div>

      <div className="mt-6">
        <EquipmentHealthBar value={equipment.health} />
      </div>
    </div>
  );
}