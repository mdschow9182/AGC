  import { ResponsiveContainer, LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

  interface ChartCardProps {
    title: string;
    children: React.ReactNode;
  }

  function ChartCard({ title, children }: ChartCardProps) {
    return (
      <div className="rounded-lg border border-border/60 bg-background/70 p-4">
        <h3 className="mb-3 font-semibold text-foreground">{title}</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {children}
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  export function SimpleLineChart({ title, data, dataKey, color }: { title: string; data: Array<{ name: string; value: number }>; dataKey: string; color: string }) {
    return (
      <ChartCard title={title}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
          <YAxis stroke="hsl(var(--muted-foreground))" />
          <Tooltip />
          <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} />
        </LineChart>
      </ChartCard>
    );
  }

  export function SimpleBarChart({ title, data, dataKey, color }: { title: string; data: Array<{ name: string; value: number }>; dataKey: string; color: string }) {
    return (
      <ChartCard title={title}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
          <YAxis stroke="hsl(var(--muted-foreground))" />
          <Tooltip />
          <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ChartCard>
    );
  }

  export function SimpleAreaChart({ title, data, dataKey, color }: { title: string; data: Array<{ name: string; value: number }>; dataKey: string; color: string }) {
    return (
      <ChartCard title={title}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
          <YAxis stroke="hsl(var(--muted-foreground))" />
          <Tooltip />
          <Area type="monotone" dataKey={dataKey} stroke={color} fill={color} fillOpacity={0.25} />
        </AreaChart>
      </ChartCard>
    );
  }

  export function SimplePieChart({ title, data }: { title: string; data: Array<{ name: string; value: number; color: string }> }) {
    return (
      <ChartCard title={title}>
        <PieChart>
          <Tooltip />
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={80}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ChartCard>
    );
  }
