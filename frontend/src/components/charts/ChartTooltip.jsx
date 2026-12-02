export function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="chart-tooltip glass-panel glass-panel-sm">
      <p className="chart-tooltip-label">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="chart-tooltip-row" style={{ color: entry.color }}>
          <span>{entry.name}</span>
          <strong>{entry.value}</strong>
        </p>
      ))}
    </div>
  );
}
