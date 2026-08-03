interface StatusBadgeProps {
  status: string;
  tone?: "success" | "warning" | "danger" | "info";
}

export function StatusBadge({ status, tone = "info" }: StatusBadgeProps) {
  const styles = {
    success: "bg-emerald-500/10 text-emerald-600",
    warning: "bg-amber-500/10 text-amber-600",
    danger: "bg-rose-500/10 text-rose-600",
    info: "bg-primary/10 text-primary",
  };

  return <span className={`rounded-full px-2 py-1 text-xs font-medium ${styles[tone]}`}>{status}</span>;
}
