import { Button } from "@/components/ui/button";

interface ReportCardProps {
  title: string;
  description: string;
  summary?: string;
  isActive?: boolean;
  onPreview?: () => void;
}

export function ReportCard({
  title,
  description,
  summary,
  isActive = false,
  onPreview,
}: ReportCardProps) {
  return (
    <div
      className={`rounded-xl border p-4 transition-all ${
        isActive
          ? "border-primary/50 bg-primary/5 shadow-sm"
          : "border-border/60 bg-background/70"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-foreground">{title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        </div>
        {isActive && (
          <span className="rounded-full bg-primary/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
            Active
          </span>
        )}
      </div>
      {summary && <p className="mt-3 text-sm text-muted-foreground">{summary}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant={isActive ? "default" : "outline"} size="sm" onClick={onPreview}>
          Preview
        </Button>
      </div>
    </div>
  );
}
