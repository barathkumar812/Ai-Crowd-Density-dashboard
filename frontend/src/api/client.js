const API_BASE = import.meta.env.VITE_API_BASE || "";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }

  return data;
}

export const api = {
  getStatus: () => request("/api/status"),
  getLiveMonitoring: () => request("/api/monitoring/live"),
  getAnalyticsSummary: () => request("/api/analytics/summary"),
  getAnalyticsHistory: () => request("/api/analytics/history"),
  getLatestHeatmap: () => request("/api/heatmap/latest"),
  getAnomalyAlerts: (limit = 20) => request(`/api/anomaly/alerts?limit=${limit}`),
  uploadVideo: (file) => {
    const formData = new FormData();
    formData.append("video", file);
    return request("/api/upload", { method: "POST", body: formData });
  },
};

export function assetUrl(path) {
  if (!path) return null;
  return `${API_BASE}${path}`;
}
