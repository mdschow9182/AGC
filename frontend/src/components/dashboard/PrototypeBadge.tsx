import { FlaskConical } from "lucide-react";

export function PrototypeBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning/10 border border-warning/40 text-warning text-[10px] font-semibold uppercase tracking-wider">
      <FlaskConical className="w-3 h-3" />
      Prototype Mode · Simulated Data
    </span>
  );
}
