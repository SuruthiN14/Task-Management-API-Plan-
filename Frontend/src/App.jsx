import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ClipboardList,
  Clock3,
  CircleCheck,
  ListTodo,
  Plus,
  RefreshCw,
  Bell,
  CalendarDays,
  UserRound,
  Settings,
  ChartNoAxesCombined,
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Search,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./services/api";

import "./App.css";

const getDateOnly = (dateValue) => {
  if (!dateValue) return null;

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return null;

  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
};

const getDayDifference = (dueDate) => {
  const due = getDateOnly(dueDate);
  if (!due) return null;

  const today = getDateOnly(new Date());
  return Math.round((due - today) / (1000 * 60 * 60 * 24));
};

const getReminderMessage = (days) => {
  if (days < 0) return `${Math.abs(days)} day(s) overdue`;
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `Due in ${days} days`;
};

const formatDate = (dateValue) => {
  if (!dateValue) return "No due date";

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "Invalid date";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [saving, setSaving] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [profile, setProfile] = useState(() =>
    readStorage("taskora-profile", {
      name: "",
      email: "",
      phone: "",
    })
  );

  const [settings, setSettings] = useState(() =>
    readStorage("taskora-settings", {
      remindersEnabled: true,
      darkMode: false,
    })
  );

  const [profileMessage, setProfileMessage] = useState("");
  const [settingsMessage, setSettingsMessage] = useState("");

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      // Always load the full task list first. Filters are applied locally.
      const response = await getTasks({ page: 1, limit: 100 });
      const taskList = Array.isArray(response.data) ? response.data : [];

      setTasks(taskList);
    } catch (err) {
      console.error("Unable to load tasks:", err);
      setError(
        err.response?.data?.message ||
          "Unable to connect to the server. Please check that your backend is running."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    localStorage.setItem("taskora-profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("taskora-settings", JSON.stringify(settings));
  }, [settings]);

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    if (activePage === "Pending") {
      result = result.filter((task) => task.status === "Pending");
    } else if (activePage === "In Progress") {
      result = result.filter((task) => task.status === "In Progress");
    } else if (activePage === "Completed") {
      result = result.filter((task) => task.status === "Completed");
    }

    const keyword = search.trim().toLowerCase();

    if (keyword) {
      result = result.filter((task) => {
        const title = task.title?.toLowerCase() || "";
        const description = task.description?.toLowerCase() || "";
        const category = task.category?.toLowerCase() || "";

        return (
          title.includes(keyword) ||
          description.includes(keyword) ||
          category.includes(keyword)
        );
      });
    }

    return result.sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    });
  }, [tasks, activePage, search]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(
      (task) => task.status === "Completed"
    ).length;
    const pending = tasks.filter(
      (task) => task.status === "Pending"
    ).length;
    const inProgress = tasks.filter(
      (task) => task.status === "In Progress"
    ).length;

    const overdue = tasks.filter((task) => {
      const days = getDayDifference(task.dueDate);
      return days !== null && days < 0 && task.status !== "Completed";
    }).length;

    return {
      total,
      completed,
      pending,
      inProgress,
      overdue,
      completion: total ? Math.round((completed / total) * 100) : 0,
    };
  }, [tasks]);

  // Reminders use all tasks, not the filtered task list.
  const reminders = useMemo(() => {
    if (!settings.remindersEnabled) return [];

    return tasks
      .filter((task) => task.status !== "Completed" && task.dueDate)
      .map((task) => ({
        ...task,
        daysRemaining: getDayDifference(task.dueDate),
      }))
      .filter(
        (task) =>
          task.daysRemaining !== null && task.daysRemaining <= 3
      )
      .sort((a, b) => a.daysRemaining - b.daysRemaining);
  }, [tasks, settings.remindersEnabled]);

  const handleAddTask = () => {
    setEditingTask(null);
    setShowTaskForm(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleSaveTask = async (taskData) => {
    try {
      setSaving(true);

      if (editingTask) {
        await updateTask(editingTask._id, taskData);
      } else {
        await createTask(taskData);
      }

      setShowTaskForm(false);
      setEditingTask(null);
      await loadData();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to save task. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTask = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await deleteTask(id);
      await loadData();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to delete task. Please try again."
      );
    }
  };

  const handleStatusChange = async (task, status) => {
    try {
      await updateTask(task._id, { status });
      await loadData();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to update task status."
      );
    }
  };

  const saveProfile = (event) => {
    event.preventDefault();
    setProfileMessage("Profile details saved successfully.");
    window.setTimeout(() => setProfileMessage(""), 3000);
  };

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSettingsMessage("Settings updated.");
    window.setTimeout(() => setSettingsMessage(""), 2500);
  };

  const pageTitle =
    activePage === "Dashboard" ? "Overview" : activePage;

  const pageSubtitle = {
    Dashboard: "Here's what's happening with your tasks today.",
    "All Tasks": "Manage all your tasks in one place.",
    Pending: "Tasks waiting to be completed.",
    "In Progress": "Keep track of the work you're doing.",
    Completed: "Review your completed tasks.",
    "My Profile": "Manage your personal information.",
    Settings: "Manage your Taskora preferences.",
    Notifications: "Your task reminders and updates.",
    "Calendar View": "See your tasks and upcoming deadlines.",
    Productivity: "Track your task completion progress.",
  }[activePage] || "Manage your workspace.";

  const renderTaskList = (list = filteredTasks) => {
    if (loading) {
      return (
        <div className="loading-state">
          <RefreshCw className="spin-icon" size={22} />
          <p>Loading tasks...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="error-state">
          <AlertTriangle size={24} />
          <p>{error}</p>
          <button className="secondary-button" onClick={loadData}>
            Try again
          </button>
        </div>
      );
    }

    if (list.length === 0) {
      return (
        <div className="empty-state">
          <ClipboardList size={38} />
          <h3>No tasks found</h3>
          <p>Create a task or try changing your search.</p>
          <button className="primary-button" onClick={handleAddTask}>
            <Plus size={17} />
            Add Task
          </button>
        </div>
      );
    }

    return (
      <div className="task-grid">
        {list.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            onStatusChange={handleStatusChange}
          />
        ))}
      </div>
    );
  };

  const renderDashboard = () => (
    <>
      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple">
            <ListTodo size={22} />
          </div>
          <div>
            <p>Total Tasks</p>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <Clock3 size={22} />
          </div>
          <div>
            <p>Pending</p>
            <h2>{stats.pending}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">
            <ClipboardList size={22} />
          </div>
          <div>
            <p>In Progress</p>
            <h2>{stats.inProgress}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <CircleCheck size={22} />
          </div>
          <div>
            <p>Completed</p>
            <h2>{stats.completed}</h2>
          </div>
        </div>
      </section>

      {settings.remindersEnabled && reminders.length > 0 && (
        <section className="reminder-banner">
          <div className="reminder-banner-icon">
            <Bell size={21} />
          </div>
          <div className="reminder-banner-content">
            <h3>You have {reminders.length} deadline reminder(s)</h3>
            <p>
              {reminders[0].title} —{" "}
              {getReminderMessage(reminders[0].daysRemaining)}
            </p>
          </div>
          <button
            className="text-button"
            onClick={() => setActivePage("Notifications")}
          >
            View reminders
          </button>
        </section>
      )}

      <section className="content-section">
        <div className="section-heading">
          <div>
            <h2>Recent Tasks</h2>
            <p>Your latest task updates.</p>
          </div>
          <button className="secondary-button" onClick={loadData}>
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {renderTaskList(
          [...tasks]
            .sort(
              (a, b) =>
                new Date(b.updatedAt || b.createdAt || 0) -
                new Date(a.updatedAt || a.createdAt || 0)
            )
            .slice(0, 6)
        )}
      </section>
    </>
  );

  const renderProfile = () => (
    <section className="personal-card profile-card">
      <div className="personal-card-heading">
        <div className="large-profile-avatar">
          <UserRound size={30} />
        </div>
        <div>
          <h2>Personal Information</h2>
          <p>Update the details associated with your profile.</p>
        </div>
      </div>

      <form className="profile-form" onSubmit={saveProfile}>
        <div className="form-field">
          <label htmlFor="profile-name">Full Name</label>
          <input
            id="profile-name"
            type="text"
            placeholder="Enter your name"
            value={profile.name}
            onChange={(event) =>
              setProfile({ ...profile, name: event.target.value })
            }
          />
        </div>

        <div className="form-field">
          <label htmlFor="profile-email">Email Address</label>
          <input
            id="profile-email"
            type="email"
            placeholder="Enter your email"
            value={profile.email}
            onChange={(event) =>
              setProfile({ ...profile, email: event.target.value })
            }
          />
        </div>

        <div className="form-field">
          <label htmlFor="profile-phone">Phone Number</label>
          <input
            id="profile-phone"
            type="tel"
            placeholder="Enter your phone number"
            value={profile.phone}
            onChange={(event) =>
              setProfile({ ...profile, phone: event.target.value })
            }
          />
        </div>

        {profileMessage && (
          <p className="success-message">
            <CheckCircle2 size={16} />
            {profileMessage}
          </p>
        )}

        <button className="primary-button" type="submit">
          Save Profile
        </button>
      </form>
    </section>
  );

  const renderSettings = () => (
    <section className="personal-card settings-card">
      <div className="personal-card-heading">
        <div className="settings-heading-icon">
          <Settings size={24} />
        </div>
        <div>
          <h2>Preferences</h2>
          <p>Control how Taskora works for you.</p>
        </div>
      </div>

      <div className="setting-row">
        <div className="setting-description">
          <div className="setting-icon">
            <Bell size={20} />
          </div>
          <div>
            <h3>Deadline Reminders</h3>
            <p>
              Show reminders for overdue tasks and tasks due within
              the next 3 days.
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={settings.remindersEnabled}
          aria-label="Toggle deadline reminders"
          className={`toggle-switch ${
            settings.remindersEnabled ? "active" : ""
          }`}
          onClick={() =>
            updateSetting(
              "remindersEnabled",
              !settings.remindersEnabled
            )
          }
        >
          <span />
        </button>
      </div>

      <div className="setting-row">
        <div className="setting-description">
          <div className="setting-icon">
            <Settings size={20} />
          </div>
          <div>
            <h3>Dark Appearance</h3>
            <p>Switch between light and dark appearance.</p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={settings.darkMode}
          aria-label="Toggle dark appearance"
          className={`toggle-switch ${
            settings.darkMode ? "active" : ""
          }`}
          onClick={() =>
            updateSetting("darkMode", !settings.darkMode)
          }
        >
          <span />
        </button>
      </div>

      {settingsMessage && (
        <p className="success-message">
          <CheckCircle2 size={16} />
          {settingsMessage}
        </p>
      )}
    </section>
  );

  const renderNotifications = () => (
    <section className="personal-card">
      <div className="section-heading">
        <div>
          <h2>Deadline Reminders</h2>
          <p>Tasks that are overdue or due within 3 days.</p>
        </div>
        <span className="count-pill">{reminders.length}</span>
      </div>

      {!settings.remindersEnabled ? (
        <div className="empty-state compact">
          <Bell size={32} />
          <h3>Reminders are turned off</h3>
          <p>Enable Deadline Reminders in Settings to see updates.</p>
          <button
            className="secondary-button"
            onClick={() => setActivePage("Settings")}
          >
            Open Settings
          </button>
        </div>
      ) : reminders.length === 0 ? (
        <div className="empty-state compact">
          <CheckCircle2 size={32} />
          <h3>You're all caught up!</h3>
          <p>No upcoming or overdue task reminders.</p>
        </div>
      ) : (
        <div className="reminder-list">
          {reminders.map((task) => (
            <div className="reminder-item" key={task._id}>
              <div
                className={`reminder-item-icon ${
                  task.daysRemaining < 0
                    ? "overdue"
                    : task.daysRemaining === 0
                    ? "today"
                    : "upcoming"
                }`}
              >
                <CalendarClock size={20} />
              </div>
              <div className="reminder-item-content">
                <h3>{task.title}</h3>
                <p>
                  {formatDate(task.dueDate)} ·{" "}
                  {task.priority || "Medium"} priority
                </p>
              </div>
              <span
                className={`reminder-status ${
                  task.daysRemaining < 0 ? "overdue-text" : ""
                }`}
              >
                {getReminderMessage(task.daysRemaining)}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );

  const renderCalendar = () => {
    const datedTasks = [...tasks]
      .filter((task) => task.dueDate)
      .sort(
        (a, b) => new Date(a.dueDate) - new Date(b.dueDate)
      );

    return (
      <section className="personal-card">
        <div className="section-heading">
          <div>
            <h2>Upcoming Schedule</h2>
            <p>Tasks arranged by their due dates.</p>
          </div>
          <CalendarDays size={23} />
        </div>

        {datedTasks.length === 0 ? (
          <div className="empty-state compact">
            <CalendarDays size={32} />
            <h3>No scheduled tasks</h3>
            <p>Add due dates to your tasks to see them here.</p>
          </div>
        ) : (
          <div className="calendar-list">
            {datedTasks.map((task) => (
              <div className="calendar-item" key={task._id}>
                <div className="calendar-date">
                  <strong>
                    {new Date(task.dueDate).getDate()}
                  </strong>
                  <span>
                    {new Date(task.dueDate).toLocaleDateString(
                      "en-IN",
                      { month: "short" }
                    )}
                  </span>
                </div>
                <div className="calendar-task-details">
                  <h3>{task.title}</h3>
                  <p>
                    {task.category || "Other"} · {task.status}
                  </p>
                </div>
                <span
                  className={`priority-label ${
                    (task.priority || "Medium").toLowerCase()
                  }`}
                >
                  {task.priority || "Medium"}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    );
  };

  const renderProductivity = () => (
    <section className="personal-card productivity-card">
      <div className="personal-card-heading">
        <div className="settings-heading-icon">
          <ChartNoAxesCombined size={24} />
        </div>
        <div>
          <h2>Productivity Report</h2>
          <p>A summary of your current task progress.</p>
        </div>
      </div>

      <div className="productivity-summary">
        <div className="productivity-number">
          <strong>{stats.completion}%</strong>
          <span>Completion rate</span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${stats.completion}%` }}
          />
        </div>
      </div>

      <div className="productivity-grid">
        <div>
          <span>Total Tasks</span>
          <strong>{stats.total}</strong>
        </div>
        <div>
          <span>Completed</span>
          <strong>{stats.completed}</strong>
        </div>
        <div>
          <span>Pending</span>
          <strong>{stats.pending}</strong>
        </div>
        <div>
          <span>In Progress</span>
          <strong>{stats.inProgress}</strong>
        </div>
        <div>
          <span>Overdue</span>
          <strong>{stats.overdue}</strong>
        </div>
      </div>
    </section>
  );

  const renderPageContent = () => {
    switch (activePage) {
      case "My Profile":
        return renderProfile();
      case "Settings":
        return renderSettings();
      case "Notifications":
        return renderNotifications();
      case "Calendar View":
        return renderCalendar();
      case "Productivity":
        return renderProductivity();
      case "Dashboard":
        return renderDashboard();
      default:
        return (
          <section className="content-section">
            <div className="section-heading">
              <div>
                <h2>{activePage}</h2>
                <p>{filteredTasks.length} task(s) found.</p>
              </div>
              <button className="primary-button" onClick={handleAddTask}>
                <Plus size={17} />
                Add Task
              </button>
            </div>
            {renderTaskList()}
          </section>
        );
    }
  };

  return (
    <div className={`app-shell ${settings.darkMode ? "dark-mode" : ""}`}>
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        onAddTask={handleAddTask}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        notificationCount={reminders.length}
      />

      <main className="main-area">
        <Header
          title={pageTitle}
          search={search}
          setSearch={setSearch}
          onNavigate={setActivePage}
          onMenuClick={() => setMobileOpen(true)}
          profileName={profile.name}
        />

        <div className="page-content">
          <div className="page-heading">
            <div>
              <h1>{pageTitle}</h1>
              <p>{pageSubtitle}</p>
            </div>

            {(activePage === "Dashboard" ||
              activePage === "All Tasks") && (
              <button className="primary-button" onClick={handleAddTask}>
                <Plus size={18} />
                Add New Task
              </button>
            )}
          </div>

          {renderPageContent()}
        </div>
      </main>

      {showTaskForm && (
        <TaskForm
          task={editingTask}
          isOpen={showTaskForm}
          loading={saving}
          onClose={() => {
            setShowTaskForm(false);
            setEditingTask(null);
          }}
          onSubmit={handleSaveTask}
        />
      )}
    </div>
  );
}

export default App;