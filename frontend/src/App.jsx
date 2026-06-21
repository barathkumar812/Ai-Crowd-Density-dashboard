import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/status")
      .then((res) => res.json())
      .then((result) => setData(result));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Crowd Density Dashboard</h1>
      <p>👥 Crowd Count: {data.crowd_count}</p>
      <p>📊 Density: {data.density}</p>
      <p>⚠ Status: {data.status}</p>
    </div>
  );
}

export default App;