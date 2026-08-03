import {
  Wheat,
  Package,
  Droplets,
  Activity,
  Clock,
} from "lucide-react";

import type { Feedstock } from "@/data/feedstock";

interface FeedstockCardProps {
  feedstock: Feedstock;
}

export default function FeedstockCard({
  feedstock,
}: FeedstockCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-all duration-300">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="rounded-lg bg-green-100 p-3 dark:bg-green-900/20">
            <Wheat className="h-6 w-6 text-green-600" />
          </div>

          <div>

            <h3 className="text-lg font-semibold">
              {feedstock.material}
            </h3>

            <p className="text-sm text-muted-foreground">
              Feedstock Material
            </p>

          </div>

        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            feedstock.status === "Good"
              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
              : feedstock.status === "Low"
              ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
              : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
          }`}
        >
          {feedstock.status}
        </span>

      </div>

      {/* Details */}

      <div className="mt-6 space-y-4">

        <div className="flex justify-between">

          <div className="flex items-center gap-2 text-muted-foreground">
            <Package className="h-4 w-4" />
            Quantity
          </div>

          <span className="font-semibold">
            {feedstock.quantity} kg
          </span>

        </div>

        <div className="flex justify-between">

          <div className="flex items-center gap-2 text-muted-foreground">
            <Package className="h-4 w-4" />
            Storage
          </div>

          <span className="font-semibold">
            {feedstock.storage}%
          </span>

        </div>

        <div className="flex justify-between">

          <div className="flex items-center gap-2 text-muted-foreground">
            <Droplets className="h-4 w-4" />
            Moisture
          </div>

          <span className="font-semibold">
            {feedstock.moisture}%
          </span>

        </div>

        <div className="flex justify-between">

          <div className="flex items-center gap-2 text-muted-foreground">
            <Activity className="h-4 w-4" />
            Feed Rate
          </div>

          <span className="font-semibold">
            {feedstock.feedRate} kg/hr
          </span>

        </div>

        <div className="flex justify-between">

          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            Updated
          </div>

          <span className="font-semibold">
            {feedstock.lastUpdated}
          </span>

        </div>

      </div>

    </div>
  );
}