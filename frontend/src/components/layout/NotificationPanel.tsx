import { BellRing, CheckCheck, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NotificationItem {
  id: number;
  title: string;
  description: string;
  type: "Critical Alerts" | "Warning Alerts" | "System Notifications" | "Maintenance Reminders";
  time: string;
  unread: boolean;
}

interface NotificationPanelProps {
  notifications: NotificationItem[];
  onToggleRead: (id: number) => void;
  onClearAll: () => void;
}

export function NotificationPanel({ notifications, onToggleRead, onClearAll }: NotificationPanelProps) {
  const unreadCount = notifications.filter((item) => item.unread).length;

  return (
    <div className="absolute right-0 top-12 z-20 w-88 rounded-lg border border-border bg-card/95 p-3 shadow-xl backdrop-blur">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">Notifications</p>
          <p className="text-xs text-muted-foreground">{unreadCount} unread</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onClearAll} className="text-xs">
          <Trash2 className="mr-1 h-3.5 w-3.5" /> Clear All
        </Button>
      </div>

      <div className="space-y-2 max-h-80 overflow-auto">
        {notifications.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-3 text-sm text-muted-foreground">All caught up.</div>
        ) : (
          notifications.map((item) => (
            <div key={item.id} className={`rounded-lg border p-3 ${item.unread ? "border-primary/30 bg-primary/5" : "border-border bg-background/60"}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <BellRing className="h-4 w-4 text-primary" />
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{item.type} • {item.time}</p>
                </div>
                <button onClick={() => onToggleRead(item.id)} className="rounded-full p-1 text-muted-foreground hover:bg-muted">
                  <CheckCheck className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
