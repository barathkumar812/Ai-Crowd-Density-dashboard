import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CHART_COLORS } from "../../constants/theme";
import { ChartTooltip } from "./ChartTooltip";

export function SessionBarChart({ sessions, height = 280 }) {
  const chartData = (sessions || []).slice(0, 8).map((session) => ({
    name: session.filename?.slice(0, 12) || session.session_id?.slice(0, 8),
    avg: session.avg_crowd_count,
    peak: session.max_crowd_count,
  }));

  if (!chartData.length) {
    return <p className="empty-chart">Upload videos to populate session analytics.</p>;
  }

  return (
    <div className="chart-container" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: CHART_COLORS.text, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: CHART_COLORS.text, fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<ChartTooltip />} />
          <Bar dataKey="avg" name="Avg Count" fill={CHART_COLORS.info} radius={[6, 6, 0, 0]} />
          <Bar dataKey="peak" name="Peak Count" fill={CHART_COLORS.secondary} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
