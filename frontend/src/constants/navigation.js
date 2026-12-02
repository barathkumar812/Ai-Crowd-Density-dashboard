import {
  LayoutDashboard,
  BarChart3,
  Upload,
  Activity,
  Flame,
  ShieldAlert,
} from "lucide-react";

export const NAV_ITEMS = [
  { to: "/", label: "Dashboard", end: true, icon: LayoutDashboard },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/upload", label: "Upload", icon: Upload },
  { to: "/monitoring", label: "Monitoring", icon: Activity },
  { to: "/heatmap", label: "Heatmap", icon: Flame },
  { to: "/anomaly", label: "Anomaly Detection", icon: ShieldAlert },
];

export const PAGE_TITLES = {
  "/": "Dashboard",
  "/analytics": "Analytics",
  "/upload": "Upload CCTV Video",
  "/monitoring": "Live Monitoring",
  "/heatmap": "Crowd Heatmap",
  "/anomaly": "Anomaly Detection",
};

export const PAGE_DESCRIPTIONS = {
  "/": "Real-time overview of crowd density and system status.",
  "/analytics": "Historical trends, density distribution, and session insights.",
  "/upload": "Upload footage for YOLOv8 detection and anomaly analysis.",
  "/monitoring": "Track live crowd metrics and frame-by-frame timeline.",
  "/heatmap": "Visualize spatial crowd concentration across the scene.",
  "/anomaly": "Review detected overcrowding, spikes, and alert history.",
};
