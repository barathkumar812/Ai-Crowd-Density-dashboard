import { useEffect, useState } from "react";
import { Flame, ScanEye } from "lucide-react";
import { api, assetUrl } from "../api/client";
import { GlassPanel } from "../components/ui/GlassPanel";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { PageHeader } from "../components/ui/PageHeader";

export default function Heatmap() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getLatestHeatmap()
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  if (!data && !error) {
    return <LoadingSpinner label="Loading heatmap..." fullPage />;
  }

  return (
    <div className="page-stack">
      <GlassPanel>
        <PageHeader
          title="Crowd Heatmap"
          description={
            data
              ? `Session ${data.session_id} · ${data.frames_processed} frames · ${data.density} density`
              : "Spatial visualization of crowd concentration."
          }
        />

        {error ? (
          <p className="empty-state">{error}</p>
        ) : (
          <div className="image-grid">
            <figure className="image-card glass-panel glass-panel-sm">
              <div className="image-card-label">
                <Flame size={16} />
                Density Heatmap
              </div>
              <img src={assetUrl(data.heatmap_url)} alt="Crowd density heatmap overlay" />
            </figure>
            <figure className="image-card glass-panel glass-panel-sm">
              <div className="image-card-label">
                <ScanEye size={16} />
                Annotated Detections
              </div>
              <img src={assetUrl(data.annotated_url)} alt="Annotated detections on last frame" />
            </figure>
          </div>
        )}
      </GlassPanel>
    </div>
  );
}
