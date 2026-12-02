import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";
import { api } from "../../api/client";
import { useSidebar } from "../../hooks/useSidebar";
import { PAGE_DESCRIPTIONS, PAGE_TITLES } from "../../constants/navigation";

export function DashboardLayout() {
  const location = useLocation();
  const { isOpen, open, close } = useSidebar();
  const [status, setStatus] = useState("Ready");

  useEffect(() => {
    api.getStatus()
      .then((data) => setStatus(data.status))
      .catch(() => {});
  }, [location.pathname]);

  const title = PAGE_TITLES[location.pathname] || "Dashboard";
  const description = PAGE_DESCRIPTIONS[location.pathname] || "";

  return (
    <div className="app-shell">
      <div className="app-bg" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
      </div>

      <Sidebar isOpen={isOpen} onClose={close} />

      <div className="app-main">
        <Navbar
          title={title}
          description={description}
          status={status}
          onMenuClick={open}
        />
        <main className="page-content">
          <Outlet context={{ setStatus }} />
        </main>
      </div>
    </div>
  );
}
