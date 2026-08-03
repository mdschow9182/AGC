import { ReactNode } from "react";

interface KpiCardProps {
  title: string;
  value: string | number;
  unit?: string;
  status: "normal" | "warning" | "critical";
  icon: ReactNode;
  subtitle?: string;
}

export default function KpiCard({
  title,
  value,
  unit,
  status,
  icon,
  subtitle,
}: KpiCardProps) {
  const statusColor = {
    normal: "text-emerald-500",
    warning: "text-amber-500",
    critical: "text-red-500",
  };

  const borderColor = {
    normal: "border-emerald-500/30",
    warning: "border-amber-500/30",
    critical: "border-red-500/30",
  };

  return (
    <div
      className={`rounded-xl border ${borderColor[status]} bg-card p-5 shadow-sm hover:shadow-lg transition`}
    >
      <div className="flex justify-between items-center">
        <h3 className="text-sm text-muted-foreground">{title}</h3>
        {icon}
      </div>

      <div className="mt-4">
        <h2 className="text-3xl font-bold">
          {value} {unit}
        </h2>

        <p className={`mt-2 text-sm font-medium ${statusColor[status]}`}>
          ● {status.toUpperCase()}
        </p>

        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
      </div>
    </div>
  );
}