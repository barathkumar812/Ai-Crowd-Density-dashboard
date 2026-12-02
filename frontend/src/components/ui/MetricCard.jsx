import { TONE_STYLES } from "../../constants/theme";

export function MetricCard({
  label,
  value,
  hint,
  tone = "neutral",
  icon: Icon,
  trend,
}) {
  const style = TONE_STYLES[tone] || TONE_STYLES.neutral;

  return (
    <article
      className="metric-card glass-panel"
      style={{ "--metric-accent": style.accent, "--metric-glow": style.glow }}
    >
      <div className="metric-card-top">
        <p className="metric-label">{label}</p>
        {Icon && (
          <span className="metric-icon" aria-hidden="true">
            <Icon size={18} />
          </span>
        )}
      </div>
      <p className="metric-value">{value ?? "—"}</p>
      {(hint || trend) && (
        <div className="metric-footer">
          {hint && <p className="metric-hint">{hint}</p>}
          {trend && <span className={`metric-trend trend-${trend.type}`}>{trend.label}</span>}
        </div>
      )}
    </article>
  );
}
