import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const chartData = [
  { day: "Mon", quantity: 680 },
  { day: "Tue", quantity: 720 },
  { day: "Wed", quantity: 760 },
  { day: "Thu", quantity: 810 },
  { day: "Fri", quantity: 850 },
  { day: "Sat", quantity: 890 },
  { day: "Sun", quantity: 840 },
];

export default function FeedstockChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">

      <h2 className="mb-5 text-xl font-semibold">
        📈 Daily Feed Trend
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={chartData}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="quantity"
            stroke="#22c55e"
            strokeWidth={3}
            dot={{ r: 5 }}
            activeDot={{ r: 7 }}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}