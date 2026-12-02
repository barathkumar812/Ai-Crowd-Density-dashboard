import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Upload from "./pages/Upload";
import Monitoring from "./pages/Monitoring";
import Heatmap from "./pages/Heatmap";
import AnomalyDetection from "./pages/AnomalyDetection";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="upload" element={<Upload />} />
          <Route path="monitoring" element={<Monitoring />} />
          <Route path="heatmap" element={<Heatmap />} />
          <Route path="anomaly" element={<AnomalyDetection />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
