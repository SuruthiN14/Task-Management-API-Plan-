import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  ListTodo,
  Clock,
  CircleCheck,
  Circle,
  Plus,
  X,
  ClipboardList,
  UserRound,
  Settings,
  Bell,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
} from "lucide-react";

const workspaceItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "All Tasks", icon: ListTodo },
  { name: "Pending", icon: Circle },
  { name: "In Progress", icon: Clock },
  { name: "Completed", icon: CircleCheck },
];

const personalItems = [
  { name: "My Profile", icon: UserRound },
  { name: "Settings", icon: Settings },
  { name: "Notifications", icon: Bell },
  { name: "Calendar View", icon: CalendarDays },
  { name: "Productivity", icon: ChartNoAxesCombined },
];

function Sidebar({
  activePage,
  setActivePage,
  onAddTask,
  mobileOpen,
  setMobileOpen,
  notificationCount = 0,
}) {
  const [personalOpen, setPersonalOpen] = useState(
    personalItems.some((item) => item.name === activePage)
  );

  useEffect(() => {
    if (personalItems.some((item) => item.name === activePage)) {
      setPersonalOpen(true);
    }
  }, [activePage]);

  const navigate = (page) => {
    setActivePage(page);
    setMobileOpen(false);
  };

  return (
    <>
      {mobileOpen && (
        <button
          className="sidebar-overlay"
          aria-label="Close sidebar"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-logo">
            <ClipboardList size={23} />
          </div>
          <span>Taskora</span>

          <button
            className="sidebar-close-button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
          >
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-scroll-area">
          <div className="sidebar-section">
            <p className="sidebar-section-label">WORKSPACE</p>

            <nav className="sidebar-nav">
              {workspaceItems.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    className={`sidebar-nav-item ${
                      activePage === item.name ? "selected" : ""
                    }`}
                    onClick={() => navigate(item.name)}
                  >
                    <Icon size={19} />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </nav>

            <button className="sidebar-add-button" onClick={onAddTask}>
              <Plus size={18} />
              <span>Add New Task</span>
            </button>
          </div>

          <div className="sidebar-personal-section">
            <button
              className={`workspace-footer ${
                personalOpen ? "workspace-footer-open" : ""
              }`}
              onClick={() => setPersonalOpen((previous) => !previous)}
              aria-expanded={personalOpen}
            >
              <div className="workspace-footer-avatar">
                <UserRound size={19} />
              </div>

              <div className="workspace-footer-text">
                <strong>My Workspace</strong>
                <span>Personal Account</span>
              </div>

              <ChevronDown
                size={18}
                className={`workspace-chevron ${
                  personalOpen ? "rotated" : ""
                }`}
              />
            </button>

            {personalOpen && (
              <div className="personal-menu">
                <p className="sidebar-section-label personal-label">
                  PERSONAL
                </p>

                {personalItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.name}
                      className={`sidebar-nav-item personal-nav-item ${
                        activePage === item.name ? "selected" : ""
                      }`}
                      onClick={() => navigate(item.name)}
                    >
                      <Icon size={18} />
                      <span>{item.name}</span>

                      {item.name === "Notifications" &&
                        notificationCount > 0 && (
                          <span className="notification-count">
                            {notificationCount > 99
                              ? "99+"
                              : notificationCount}
                          </span>
                        )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-bottom-mark">T</div>
          <div>
            <strong>Taskora</strong>
            <span>Organize your day</span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;