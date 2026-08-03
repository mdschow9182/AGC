import { Activity } from "lucide-react";

interface ActivityItem {
  id: number;
  time: string;
  equipment: string;
  event: string;
}

interface EquipmentActivityProps {
  activities: ActivityItem[];
}

export default function EquipmentActivity({
  activities,
}: EquipmentActivityProps) {
  return (
    <div className="rounded-xl border border-border bg-card shadow-sm">

      {/* Header */}

      <div className="flex items-center gap-2 border-b px-6 py-4">

        <Activity className="h-5 w-5 text-primary" />

        <h2 className="text-lg font-semibold">
          Recent Equipment Activity
        </h2>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b bg-muted/40">

              <th className="px-6 py-3 text-left text-sm font-semibold">
                Time
              </th>

              <th className="px-6 py-3 text-left text-sm font-semibold">
                Equipment
              </th>

              <th className="px-6 py-3 text-left text-sm font-semibold">
                Event
              </th>

            </tr>

          </thead>

          <tbody>

            {activities.map((activity) => (

              <tr
                key={activity.id}
                className="border-b hover:bg-muted/30 transition-colors"
              >

                <td className="px-6 py-4 text-sm">
                  {activity.time}
                </td>

                <td className="px-6 py-4 font-medium">
                  {activity.equipment}
                </td>

                <td className="px-6 py-4">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      activity.event === "Started"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : activity.event === "Stopped"
                        ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                        : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                    }`}
                  >
                    {activity.event}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}