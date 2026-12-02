import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import { NAV_ITEMS } from "../../constants/navigation";

export function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? "visible" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`sidebar glass-panel ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-inner">
          <div className="sidebar-brand">
            <div className="brand-logo">
              <span>AI</span>
            </div>
            <div>
              <p className="brand-title">CrowdSense</p>
              <p className="brand-subtitle">Density Intelligence</p>
            </div>
            <button
              type="button"
              className="icon-button sidebar-close"
              onClick={onClose}
              aria-label="Close navigation"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="sidebar-nav" aria-label="Main navigation">
            {NAV_ITEMS.map(({ to, label, end, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={onClose}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "nav-link-active" : ""}`
                }
              >
                <Icon size={18} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="sidebar-footer glass-panel glass-panel-sm">
            <p className="sidebar-footer-label">System</p>
            <p className="sidebar-footer-value">YOLOv8 · OpenCV</p>
            <p className="sidebar-footer-muted">Real-time crowd analytics</p>
          </div>
        </div>
      </aside>
    </>
  );
}
