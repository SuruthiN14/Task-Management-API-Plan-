import { Bell, Menu, Search, UserRound } from "lucide-react";

function Header({
  title,
  search,
  setSearch,
  onNavigate,
  onMenuClick,
  profileName,
}) {
  const initial = profileName?.trim()
    ? profileName.trim().charAt(0).toUpperCase()
    : "S";

  return (
    <header className="top-header">
      <div className="header-left">
        <button
          className="mobile-menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={23} />
        </button>

        <div className="header-title">
          <span>Workspace</span>
          <h2>{title}</h2>
        </div>
      </div>

      <div className="header-actions">
        <div className="header-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search tasks..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <button
          className="header-icon-button"
          onClick={() => onNavigate("Notifications")}
          aria-label="Open notifications"
          title="Notifications"
        >
          <Bell size={20} />
        </button>

        <button
          className="header-avatar"
          onClick={() => onNavigate("My Profile")}
          aria-label="Open my profile"
          title="My Profile"
        >
          {initial}
        </button>
      </div>
    </header>
  );
}

export default Header;