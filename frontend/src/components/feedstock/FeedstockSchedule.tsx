import { feedSchedule } from "@/data/feedstock";
import { Clock3 } from "lucide-react";

export default function FeedstockSchedule() {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <Clock3 className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-semibold">Feed Schedule</h2>
      </div>

      <div className="space-y-4">
        {feedSchedule.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-lg border border-border p-4"
          >
            <div>
              <h3 className="font-semibold">{item.task}</h3>
              <p className="text-sm text-muted-foreground">
                Scheduled Operation
              </p>
            </div>

            <span className="rounded-lg bg-primary/10 px-3 py-2 font-semibold text-primary">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}