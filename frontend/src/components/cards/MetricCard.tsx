interface MetricCardProps {
  title: string;
  value: string;
  detail: string;
}

export function MetricCard({ title, value, detail }: MetricCardProps) {
  return (
    <div className="rounded-lg border border-border/60 bg-background/70 p-4">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="mt-3 text-2xl font-semibold text-foreground">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
    </div>
  );
}
