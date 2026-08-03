import { feedLogs } from "@/data/feedstock";
import { CheckCircle2 } from "lucide-react";

export default function FeedstockTable() {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">

      <h2 className="mb-5 text-xl font-semibold">
        📋 Recent Feed Logs
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="border-b">

            <tr className="text-left">

              <th className="py-3 px-2">Time</th>

              <th className="py-3 px-2">Material</th>

              <th className="py-3 px-2">Weight</th>

              <th className="py-3 px-2">Status</th>

            </tr>

          </thead>

          <tbody>

            {feedLogs.map((log) => (

              <tr
                key={log.id}
                className="border-b border-border hover:bg-muted/30 transition"
              >

                <td className="py-4 px-2">
                  {log.time}
                </td>

                <td className="py-4 px-2 font-medium">
                  {log.material}
                </td>

                <td className="py-4 px-2">
                  {log.weight}
                </td>

                <td className="py-4 px-2">

                  <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">

                    <CheckCircle2 className="h-4 w-4" />

                    Added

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