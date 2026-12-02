import { Bell, Menu, Search } from "lucide-react";
import { StatusBadge } from "../ui/StatusBadge";

export function Navbar({ title, description, status, onMenuClick }) {
  return (
    <header className="navbar glass-panel">
      <div className="navbar-left">
        <button
          type="button"
          className="icon-button navbar-menu"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>
        <div>
          <p className="navbar-eyebrow">AI Crowd Density Platform</p>
          <h1 className="navbar-title">{title}</h1>
          {description && <p className="navbar-desc">{description}</p>}
        </div>
      </div>

      <div className="navbar-right">
        <label className="navbar-search">
          <Search size={16} aria-hidden="true" />
          <input type="search" placeholder="Search sessions..." aria-label="Search sessions" />
        </label>
        <button type="button" className="icon-button" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <StatusBadge status={status || "Ready"} />
      </div>
    </header>
  );
}
