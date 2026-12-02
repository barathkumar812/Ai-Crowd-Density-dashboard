import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Layers,
  Upload,
  Users,
} from "lucide-react";
import { api } from "../api/client";
import { CrowdAreaChart } from "../components/charts/CrowdAreaChart";
import { MetricCard } from "../components/ui/MetricCard";
import { GlassPanel } from "../components/ui/GlassPanel";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { PageHeader } from "../components/ui/PageHeader";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [monitoring, setMonitoring] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.getStatus(), api.getLiveMonitoring()])
      .then(([statusData, monitoringData]) => {
        setData(statusData);
        setMonitoring(monitoringData);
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

  if (!data) {
    return <LoadingSpinner label="Loading dashboard..." fullPage />;
  }

  const timeline = monitoring?.timeline || [];

  return (
    <div className="page-stack">
      <section className="metrics-grid">
        <MetricCard
          label="Crowd Count"
          value={data.crowd_count}
          hint="Latest frame detections"
          tone="primary"
          icon={Users}
        />
        <MetricCard
          label="Density Level"
          value={data.density}
          hint={`Score: ${data.density_score || 0}`}
          tone="warning"
          icon={Layers}
        />
        <MetricCard
          label="System Status"
          value={data.status}
          hint={data.session_id ? `Session ${data.session_id}` : "Awaiting upload"}
          tone="success"
          icon={Activity}
        />
        <MetricCard
          label="Anomaly"
          value={data.anomaly}
          hint={data.anomaly === "None" ? "All clear" : "Review alerts"}
          tone={data.anomaly === "None" ? "info" : "danger"}
          icon={AlertTriangle}
        />
      </section>

      <div className="content-grid content-grid-2">
        <GlassPanel>
          <PageHeader
            title="Crowd Timeline"
            description="Frame-by-frame person detections from the latest session."
          />
          <CrowdAreaChart data={timeline} height={300} />
        </GlassPanel>

        <GlassPanel>
          <PageHeader title="Quick Actions" description="Jump into common workflows." />
          <div className="action-grid">
            <Link to="/upload" className="action-card glass-panel glass-panel-sm">
              <Upload size={20} />
              <div>
                <strong>Upload Video</strong>
                <p>Run YOLOv8 detection pipeline</p>
              </div>
              <ArrowUpRight size={16} />
            </Link>
            <Link to="/monitoring" className="action-card glass-panel glass-panel-sm">
              <Activity size={20} />
              <div>
                <strong>Live Monitoring</strong>
                <p>Track crowd metrics in real time</p>
              </div>
              <ArrowUpRight size={16} />
            </Link>
            <Link to="/analytics" className="action-card glass-panel glass-panel-sm">
              <Layers size={20} />
              <div>
                <strong>View Analytics</strong>
                <p>Explore trends and distribution</p>
              </div>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </GlassPanel>
      </div>

      <GlassPanel>
        <PageHeader title="Session Overview" />
        <div className="info-grid">
          <div className="info-item">
            <span>Session ID</span>
            <strong>{data.session_id || "None"}</strong>
          </div>
          <div className="info-item">
            <span>Frames Processed</span>
            <strong>{data.frames_processed || 0}</strong>
          </div>
          <div className="info-item">
            <span>Density Score</span>
            <strong>{data.density_score || 0}</strong>
          </div>
          <div className="info-item">
            <span>Max Crowd</span>
            <strong>{data.max_crowd_count || data.crowd_count || 0}</strong>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
