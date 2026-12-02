import { useEffect, useState } from "react";
import { AlertTriangle, BarChart3, TrendingUp, Users } from "lucide-react";
import { api } from "../api/client";
import { DensityPieChart } from "../components/charts/DensityPieChart";
import { SessionBarChart } from "../components/charts/SessionBarChart";
import { MetricCard } from "../components/ui/MetricCard";
import { GlassPanel } from "../components/ui/GlassPanel";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { PageHeader } from "../components/ui/PageHeader";

export default function Analytics() {
  const [summary, setSummary] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.getAnalyticsSummary(), api.getAnalyticsHistory()])
      .then(([summaryData, historyData]) => {
        setSummary(summaryData);
        setHistory(historyData.sessions || []);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <GlassPanel className="error-panel">
        <p>{error}</p>
      </GlassPanel>
    );
  }

  if (!summary) {
    return <LoadingSpinner label="Loading analytics..." fullPage />;
  }

  return (
    <div className="page-stack">
      <section className="metrics-grid">
        <MetricCard
          label="Total Sessions"
          value={summary.total_sessions}
          tone="primary"
          icon={BarChart3}
        />
        <MetricCard
          label="Average Crowd"
          value={summary.avg_crowd_count}
          tone="info"
          icon={Users}
        />
        <MetricCard
          label="Peak Crowd"
          value={summary.max_crowd_count}
          tone="warning"
          icon={TrendingUp}
        />
        <MetricCard
          label="Alert Rate"
          value={`${summary.alert_rate}%`}
          tone="danger"
          icon={AlertTriangle}
        />
      </section>

      <div className="content-grid content-grid-2">
        <GlassPanel>
          <PageHeader
            title="Session Comparison"
            description="Average vs peak crowd counts across recent uploads."
          />
          <SessionBarChart sessions={history} height={320} />
        </GlassPanel>

        <GlassPanel>
          <PageHeader
            title="Density Distribution"
            description="Breakdown of Low, Medium, High, and Critical sessions."
          />
          <DensityPieChart distribution={summary.density_distribution} height={320} />
        </GlassPanel>
      </div>

      <GlassPanel>
        <PageHeader title="Recent Sessions" description="Detailed history of processed CCTV footage." />
        {history.length === 0 ? (
          <p className="empty-state">No sessions yet. Upload a video to begin analytics.</p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>File</th>
                  <th>Count</th>
                  <th>Avg</th>
                  <th>Peak</th>
                  <th>Density</th>
                  <th>Status</th>
                  <th>Anomaly</th>
                </tr>
              </thead>
              <tbody>
                {history.map((session) => (
                  <tr key={session.session_id}>
                    <td>{session.filename}</td>
                    <td>{session.crowd_count}</td>
                    <td>{session.avg_crowd_count}</td>
                    <td>{session.max_crowd_count}</td>
                    <td>
                      <span className={`density-pill density-${session.density?.toLowerCase()}`}>
                        {session.density}
                      </span>
                    </td>
                    <td>{session.status}</td>
                    <td>{session.anomaly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassPanel>
    </div>
  );
}
