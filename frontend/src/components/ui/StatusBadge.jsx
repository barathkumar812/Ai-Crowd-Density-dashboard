const STATUS_MAP = {
  alert: "danger",
  processed: "success",
  ready: "info",
};

export function StatusBadge({ status }) {
  const normalized = (status || "Ready").toLowerCase();
  const tone = STATUS_MAP[normalized] || "neutral";

  return (
    <span className={`status-badge badge-${tone}`}>
      <span className="status-dot" aria-hidden="true" />
      {status || "Ready"}
    </span>
  );
}
