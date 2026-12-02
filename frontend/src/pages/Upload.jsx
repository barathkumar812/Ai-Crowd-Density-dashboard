import { useCallback, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  CheckCircle2,
  CloudUpload,
  FileVideo,
  Loader2,
  Sparkles,
} from "lucide-react";
import { api } from "../api/client";
import { MetricCard } from "../components/ui/MetricCard";
import { GlassPanel } from "../components/ui/GlassPanel";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { PageHeader } from "../components/ui/PageHeader";

export default function Upload() {
  const { setStatus } = useOutletContext();
  const [video, setVideo] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState("");

  const handleFile = useCallback((file) => {
    if (file && file.type.startsWith("video/")) {
      setVideo(file);
      setError("");
      setResult(null);
    } else {
      setError("Please select a valid video file.");
    }
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      setDragOver(false);
      handleFile(event.dataTransfer.files?.[0]);
    },
    [handleFile],
  );

  const uploadVideo = async () => {
    if (!video) {
      setError("Please select a video file.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await api.uploadVideo(video);
      setResult(data);
      setStatus?.(data.status);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-stack">
      <div className="content-grid content-grid-upload">
        <GlassPanel className="upload-panel">
          <PageHeader
            title="Upload CCTV Footage"
            description="Supported: MP4, AVI, MOV, MKV, WEBM. Max 200 MB."
          />

          <div
            className={`dropzone glass-panel glass-panel-sm ${dragOver ? "dropzone-active" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onDrop}
          >
            <div className="dropzone-icon">
              <CloudUpload size={28} />
            </div>
            <p className="dropzone-title">Drag & drop your video here</p>
            <p className="dropzone-subtitle">or browse from your device</p>
            <label className="button button-primary">
              <FileVideo size={16} />
              Choose File
              <input
                type="file"
                accept="video/*"
                hidden
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </label>
          </div>

          {video && (
            <div className="selected-file glass-panel glass-panel-sm">
              <FileVideo size={18} />
              <div>
                <strong>{video.name}</strong>
                <p>{(video.size / (1024 * 1024)).toFixed(2)} MB</p>
              </div>
            </div>
          )}

          <button
            type="button"
            className="button button-primary button-lg"
            onClick={uploadVideo}
            disabled={loading || !video}
          >
            {loading ? (
              <>
                <Loader2 size={18} className="spin" />
                Processing...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Upload & Analyze
              </>
            )}
          </button>

          {loading && <LoadingSpinner label="Running YOLOv8 detection pipeline..." />}
          {error && <p className="error-text">{error}</p>}
        </GlassPanel>

        <GlassPanel>
          <PageHeader
            title="Pipeline Steps"
            description="What happens after you upload."
          />
          <ul className="pipeline-list">
            <li><span>1</span> Frame sampling with OpenCV</li>
            <li><span>2</span> Person detection via YOLOv8</li>
            <li><span>3</span> Crowd density scoring</li>
            <li><span>4</span> Heatmap generation</li>
            <li><span>5</span> Anomaly detection rules</li>
          </ul>
        </GlassPanel>
      </div>

      {result && (
        <>
          <section className="metrics-grid">
            <MetricCard label="Crowd Count" value={result.crowd_count} tone="primary" icon={CheckCircle2} />
            <MetricCard label="Average" value={result.avg_crowd_count} tone="info" />
            <MetricCard label="Peak" value={result.max_crowd_count} tone="warning" />
            <MetricCard label="Density" value={result.density} tone="success" />
          </section>

          <GlassPanel>
            <PageHeader title="Analysis Result" />
            <div className="info-grid">
              <div className="info-item"><span>Status</span><strong>{result.status}</strong></div>
              <div className="info-item"><span>Anomaly</span><strong>{result.anomaly}</strong></div>
              <div className="info-item"><span>Frames</span><strong>{result.frames_processed}</strong></div>
              <div className="info-item"><span>Session</span><strong>{result.session_id}</strong></div>
            </div>
          </GlassPanel>
        </>
      )}
    </div>
  );
}
