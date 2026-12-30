
import {
  LayoutDashboard,
  ListTodo,
  Clock,
  CircleCheck,
  Circle,
  Plus,
  X,
  ClipboardList,
} from "lucide-react";

function Sidebar({ activePage, setActivePage, onAddTask, mobileOpen, setMobileOpen }) {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "All Tasks", icon: ListTodo },
    { name: "Pending", icon: Circle },
    { name: "In Progress", icon: Clock },
    { name: "Completed", icon: CircleCheck },
  ];

  const handleNavigation = (name) => {
    setActivePage(name);
    setMobileOpen(false);
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <ClipboardList size={25} />
          </div>
          <h2>TaskFlow</h2>

          <button
            className="mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => handleNavigation(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="sidebar-add-btn" onClick={onAddTask}>
            <Plus size={19} />
            <span>Add New Task</span>
          </button>

          <div className="sidebar-footer">
            <div className="profile-avatar">S</div>
            <div>
              <strong>My Workspace</strong>
              <small>Personal Account</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
