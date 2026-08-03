import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface ProductionData {
  time: string;
  production: number;
  target: number;
}

interface ProductionChartProps {
  data: ProductionData[];
}

export function ProductionChart({ data }: ProductionChartProps) {
  return (
    <div className="metric-card h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground"><h3 className="text-sm font-semibold text-foreground">Biogas Production (24h)</h3></h3>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-muted-foreground">Actual</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-secondary" />
            <span className="text-muted-foreground">Target</span>
          </div>
        </div>
      </div>
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="productionGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(142 70% 45%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(142 70% 45%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="targetGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(185 60% 45%)" stopOpacity={0.2} />
                <stop offset="95%" stopColor="hsl(185 60% 45%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 20%)" />
            <XAxis
              dataKey="time"
              stroke="hsl(215 15% 55%)"
              fontSize={10}
              tickLine={false}
            />
            <YAxis
              stroke="hsl(215 15% 55%)"
              fontSize={10}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(220 18% 12%)",
                border: "1px solid hsl(220 15% 20%)",
                borderRadius: "8px",
                color: "hsl(210 20% 95%)",
              }}
            />
            <Area
              type="monotone"
              dataKey="target"
              stroke="hsl(185 60% 45%)"
              strokeWidth={1}
              fill="url(#targetGradient)"
              strokeDasharray="5 5"
            />
            <Area
              type="monotone"
              dataKey="production"
              stroke="hsl(142 70% 45%)"
              strokeWidth={2}
              fill="url(#productionGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
