
import { Search, Bell, Menu } from "lucide-react";

function Header({ search, setSearch, onMenuClick }) {
  return (
    <header className="top-header">
      <div className="header-left">
        <button className="mobile-menu" onClick={onMenuClick}>
          <Menu size={22} />
        </button>
        <div>
          <h1>Task Management</h1>
          <p>Organize your work and stay productive.</p>
        </div>
      </div>

      <div className="header-actions">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button className="notification-btn" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="header-avatar">S</div>
      </div>
    </header>
  );
}

export default Header;
