import { DashboardLayout } from "@/components/layout/DashboardLayout";
import FeedstockKpi from "@/components/feedstock/FeedstockKpi";
import FeedstockCard from "@/components/feedstock/FeedstockCard";
import FeedstockInventory from "@/components/feedstock/FeedstockInventory";
import FeedstockChart from "@/components/feedstock/FeedstockChart";
import FeedstockTable from "@/components/feedstock/FeedstockTable";
import FeedstockSchedule from "@/components/feedstock/FeedstockSchedule";
import { feedstockData, feedstockSummary } from "@/data/feedstock";

export default function FeedstockPage() {
  return (
    <DashboardLayout
      title="Feedstock"
      subtitle="Monitor feedstock inventory, feed performance, and scheduled operations"
    >
      <div className="space-y-8">
        <FeedstockKpi
          todayFeed={feedstockSummary.todayFeed}
          storageLevel={feedstockSummary.storageLevel}
          moisture={feedstockSummary.moisture}
          feedRate={feedstockSummary.feedRate}
        />

        <section>
          <div className="mb-4">
            <h2 className="text-xl font-semibold">Feedstock Overview</h2>
            <p className="text-sm text-muted-foreground">
              Current status of the feedstock materials in the plant.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {feedstockData.map((feedstock) => (
              <FeedstockCard key={feedstock.id} feedstock={feedstock} />
            ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <FeedstockInventory data={feedstockData} />
          <FeedstockChart />
        </div>

        <FeedstockTable />
        <FeedstockSchedule />
      </div>
    </DashboardLayout>
  );
}