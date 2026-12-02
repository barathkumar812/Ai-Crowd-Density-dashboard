import { useEffect, useState } from "react";
import { Activity, AlertTriangle, Radio, Users, Waves } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { api } from "../api/client";
import { CHART_COLORS } from "../constants/theme";
import { ChartTooltip } from "../components/charts/ChartTooltip";
import { CrowdAreaChart } from "../components/charts/CrowdAreaChart";
import { MetricCard } from "../components/ui/MetricCard";
import { GlassPanel } from "../components/ui/GlassPanel";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { PageHeader } from "../components/ui/PageHeader";

export default function Monitoring() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    const load = () => {
      api.getLiveMonitoring()
        .then((result) => {
          setData(result);
          setLastUpdated(new Date());
          setError("");
        })
        .catch((err) => setError(err.message));
    };

    load();
    const interval = setInterval(load, 5000);
    return () => clearInterval(interval);
  }, []);

  if (error && !data) {
    return (
      <GlassPanel className="error-panel">
        <p>{error}</p>
      </GlassPanel>
    );
  }

  if (!data) {
    return <LoadingSpinner label="Connecting to monitoring feed..." fullPage />;
  }

  const timeline = data.timeline || [];
  const lineData = timeline.map((item) => ({
    name: `F${item.frame_index}`,
    count: item.count,
    movingAvg: timeline.length
      ? Math.round(
          timeline
            .slice(0, timeline.findIndex((t) => t.frame_index === item.frame_index) + 1)
            .reduce((sum, t) => sum + t.count, 0) /
            (timeline.findIndex((t) => t.frame_index === item.frame_index) + 1),
        )
      : item.count,
  }));

  return (
    <div className="page-stack">
      <div className="monitoring-banner glass-panel">
        <div className="live-indicator">
          <Radio size={16} className={data.active ? "pulse" : ""} />
          <span>{data.active ? "Live Session Active" : "No Active Session"}</span>
        </div>
        {data.active && <p className="monitoring-file">{data.filename}</p>}
        {lastUpdated && (
          <p className="monitoring-updated">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </p>
        )}
      </div>

      <section className="metrics-grid">
        <MetricCard label="Live Count" value={data.crowd_count} tone="primary" icon={Users} />
        <MetricCard label="Density" value={data.density} tone="warning" icon={Waves} />
        <MetricCard label="Status" value={data.status} tone="success" icon={Activity} />
        <MetricCard
          label="Anomaly"
          value={data.anomaly}
          tone={data.anomaly === "None" ? "info" : "danger"}
          icon={AlertTriangle}
        />
      </section>

      {!data.active ? (
        <GlassPanel>
          <PageHeader
            title="Waiting for Data"
            description="Upload a CCTV video to populate the live monitoring timeline."
          />
          <p className="empty-state">No processed session available yet.</p>
        </GlassPanel>
      ) : (
        <div className="content-grid content-grid-2">
          <GlassPanel>
            <PageHeader title="Crowd Area Chart" description="Detection counts across sampled frames." />
            <CrowdAreaChart data={timeline} height={320} />
          </GlassPanel>

          <GlassPanel>
            <PageHeader title="Trend Line" description="Crowd count with rolling average overlay." />
            <div className="chart-container" style={{ height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: CHART_COLORS.text, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: CHART_COLORS.text, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="count"
                    name="Count"
                    stroke={CHART_COLORS.primary}
                    strokeWidth={2.5}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="movingAvg"
                    name="Moving Avg"
                    stroke={CHART_COLORS.secondary}
                    strokeWidth={2}
                    strokeDasharray="6 4"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassPanel>
        </div>
      )}
    </div>
  );
}
