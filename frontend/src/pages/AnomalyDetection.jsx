import { useEffect, useState } from "react";
import { ShieldAlert } from "lucide-react";
import { api } from "../api/client";
import { GlassPanel } from "../components/ui/GlassPanel";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { PageHeader } from "../components/ui/PageHeader";

const SEVERITY_CLASS = {
  high: "danger",
  medium: "warning",
  low: "info",
};

export default function AnomalyDetection() {
  const [alerts, setAlerts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getAnomalyAlerts()
      .then((data) => setAlerts(data.alerts || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <LoadingSpinner label="Loading anomaly alerts..." fullPage />;
  }

  return (
    <div className="page-stack">
      <GlassPanel>
        <PageHeader
          title="Anomaly Detection"
          description="Overcrowding, sudden spikes, and sustained pressure alerts."
        />

        {error && <p className="error-text">{error}</p>}

        {alerts.length === 0 ? (
          <div className="empty-state-block">
            <ShieldAlert size={32} />
            <p>No anomalies detected yet.</p>
          </div>
        ) : (
          <div className="alert-list">
            {alerts.map((alert, index) => (
              <article
                key={`${alert.session_id}-${alert.type}-${index}`}
                className={`alert-card glass-panel glass-panel-sm alert-${SEVERITY_CLASS[alert.severity] || "neutral"}`}
              >
                <div className="alert-header">
                  <strong>{alert.type.replace(/_/g, " ")}</strong>
                  <span className={`status-badge badge-${SEVERITY_CLASS[alert.severity] || "neutral"}`}>
                    {alert.severity}
                  </span>
                </div>
                <p>{alert.message}</p>
                <p className="alert-meta">
                  {alert.filename} · {new Date(alert.timestamp).toLocaleString()}
                </p>
              </article>
            ))}
          </div>
        )}
      </GlassPanel>
    </div>
  );
}
