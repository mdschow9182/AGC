import type { Feedstock } from "@/data/feedstock";

interface FeedstockInventoryProps {
  data: Feedstock[];
}

export default function FeedstockInventory({
  data,
}: FeedstockInventoryProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">

      <h2 className="text-xl font-semibold mb-6">
        📦 Feedstock Inventory
      </h2>

      <div className="space-y-6">

        {data.map((item) => (

          <div key={item.id}>

            <div className="flex justify-between mb-2">

              <span className="font-medium">
                {item.material}
              </span>

              <span className="font-semibold">
                {item.storage}%
              </span>

            </div>

            <div className="h-3 rounded-full bg-muted overflow-hidden">

              <div
                className={`h-full rounded-full transition-all duration-700
                  ${
                    item.storage > 70
                      ? "bg-green-500"
                      : item.storage > 40
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }
                `}
                style={{
                  width: `${item.storage}%`,
                }}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}