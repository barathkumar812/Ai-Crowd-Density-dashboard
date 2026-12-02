import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { CHART_COLORS, DENSITY_COLORS } from "../../constants/theme";
import { ChartTooltip } from "./ChartTooltip";

export function DensityPieChart({ distribution, height = 280 }) {
  const chartData = Object.entries(distribution || {})
    .filter(([, value]) => value > 0)
    .map(([name, value]) => ({ name, value }));

  if (!chartData.length) {
    return <p className="empty-chart">No density data yet.</p>;
  }

  return (
    <div className="chart-container" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={62}
            outerRadius={96}
            paddingAngle={4}
            stroke="transparent"
          >
            {chartData.map((entry) => (
              <Cell
                key={entry.name}
                fill={DENSITY_COLORS[entry.name] || CHART_COLORS.muted}
              />
            ))}
          </Pie>
          <Tooltip content={<ChartTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="chart-legend">
        {chartData.map((entry) => (
          <div key={entry.name} className="legend-item">
            <span
              className="legend-dot"
              style={{ background: DENSITY_COLORS[entry.name] || CHART_COLORS.muted }}
            />
            <span>{entry.name}</span>
            <strong>{entry.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
