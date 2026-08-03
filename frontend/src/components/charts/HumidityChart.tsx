import { useEffect, useMemo, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import {
  fetchSensorHistory,
  SensorHistoryPoint,
} from "@/lib/api";

const HumidityChart = () => {
  const [data, setData] = useState<SensorHistoryPoint[]>([]);

  const loadData = async () => {
    try {
      const history = await fetchSensorHistory();
      setData(history);
    } catch (error) {
      console.error("Failed to load humidity history:", error);
    }
  };

  useEffect(() => {
    loadData();

    const interval = setInterval(loadData, 2000);

    return () => clearInterval(interval);
  }, []);

  const stats = useMemo(() => {
    if (data.length === 0) {
      return {
        current: 0,
        average: 0,
        minimum: 0,
        maximum: 0,
      };
    }

    const values = data.map((item) => item.humidity);

    return {
      current: values[values.length - 1],
      average:
        values.reduce((sum, value) => sum + value, 0) /
        values.length,
      minimum: Math.min(...values),
      maximum: Math.max(...values),
    };
  }, [data]);

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">
          💧 Humidity Trend
        </h2>

        <span className="text-sm text-muted-foreground">
          Last 20 Readings
        </span>
      </div>

      {/* Statistics */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">

        <div className="rounded-lg border border-border p-4 text-center">
          <p className="text-sm text-muted-foreground">
            Current
          </p>

          <h3 className="text-2xl font-bold text-blue-500">
            {stats.current.toFixed(0)}%
          </h3>
        </div>

        <div className="rounded-lg border border-border p-4 text-center">
          <p className="text-sm text-muted-foreground">
            Average
          </p>

          <h3 className="text-2xl font-bold text-cyan-500">
            {stats.average.toFixed(1)}%
          </h3>
        </div>

        <div className="rounded-lg border border-border p-4 text-center">
          <p className="text-sm text-muted-foreground">
            Minimum
          </p>

          <h3 className="text-2xl font-bold text-green-500">
            {stats.minimum.toFixed(0)}%
          </h3>
        </div>

        <div className="rounded-lg border border-border p-4 text-center">
          <p className="text-sm text-muted-foreground">
            Maximum
          </p>

          <h3 className="text-2xl font-bold text-red-500">
            {stats.maximum.toFixed(0)}%
          </h3>
        </div>

      </div>

      {/* Chart */}

      <ResponsiveContainer
        width="100%"
        height={320}
      >
        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="time"
            tick={{ fontSize: 12 }}
          />

          <YAxis
            tick={{ fontSize: 12 }}
            domain={["dataMin - 5", "dataMax + 5"]}
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="humidity"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6 }}
            animationDuration={500}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
};

export default HumidityChart;