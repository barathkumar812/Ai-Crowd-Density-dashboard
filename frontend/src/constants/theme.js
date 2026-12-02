export const CHART_COLORS = {
  primary: "#6366f1",
  secondary: "#8b5cf6",
  success: "#22c55e",
  warning: "#f59e0b",
  danger: "#ef4444",
  info: "#06b6d4",
  muted: "#64748b",
  grid: "rgba(148, 163, 184, 0.12)",
  text: "#94a3b8",
};

export const DENSITY_COLORS = {
  Low: CHART_COLORS.success,
  Medium: CHART_COLORS.warning,
  High: CHART_COLORS.danger,
  Critical: "#dc2626",
};

export const TONE_STYLES = {
  primary: { accent: CHART_COLORS.primary, glow: "rgba(99, 102, 241, 0.25)" },
  success: { accent: CHART_COLORS.success, glow: "rgba(34, 197, 94, 0.25)" },
  warning: { accent: CHART_COLORS.warning, glow: "rgba(245, 158, 11, 0.25)" },
  danger: { accent: CHART_COLORS.danger, glow: "rgba(239, 68, 68, 0.25)" },
  info: { accent: CHART_COLORS.info, glow: "rgba(6, 182, 212, 0.25)" },
  neutral: { accent: CHART_COLORS.muted, glow: "rgba(100, 116, 139, 0.2)" },
};
