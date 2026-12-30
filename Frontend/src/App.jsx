
import { useCallback, useEffect, useState } from "react";
import {
  ClipboardList,
  Clock3,
  CircleCheck,
  ListTodo,
  Plus,
  RefreshCw,
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";

import {
  getTasks,
  getTaskStats,
  createTask,
  updateTask,
  deleteTask,
} from "./services/api";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setError("");

      const params = {};

      if (activePage === "Pending") {
        params.status = "Pending";
      } else if (activePage === "In Progress") {
        params.status = "In Progress";
      } else if (activePage === "Completed") {
        params.status = "Completed";
      }

      if (search.trim()) {
        params.search = search.trim();
      }

      const [taskResponse, statsResponse] = await Promise.all([
        getTasks(params),
        getTaskStats(),
      ]);

      setTasks(taskResponse.data || []);
      setStats(
        statsResponse.data || {
          total: 0,
          pending: 0,
          inProgress: 0,
          completed: 0,
        }
      );
    } catch (err) {
      console.error("Loading error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to connect to the backend. Check whether your server is running."
      );
    } finally {
      setLoading(false);
    }
  }, [activePage, search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData();
    }, 300);

    return () => clearTimeout(timer);
  }, [loadData]);

  const handleAddTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = async (taskData) => {
    if (editingTask) {
      await updateTask(editingTask._id, taskData);
    } else {
      await createTask(taskData);
    }

    await loadData();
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
        err.response?.data?.message || "Unable to delete task."
      );
    }
  };

  const statCards = [
    {
      title: "Total Tasks",
      value: stats.total,
      icon: ListTodo,
      color: "blue",
      detail: "All your tasks",
    },
    {
      title: "Pending",
      value: stats.pending,
      icon: ClipboardList,
      color: "orange",
      detail: "Waiting to start",
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      icon: Clock3,
      color: "purple",
      detail: "Currently working",
    },
    {
      title: "Completed",
      value: stats.completed,
      icon: CircleCheck,
      color: "green",
      detail: "Successfully finished",
    },
  ];

  const pageTitle =
    activePage === "Dashboard" ? "Overview" : activePage;

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        onAddTask={handleAddTask}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="main-content">
        <Header
          search={search}
          setSearch={setSearch}
          onMenuClick={() => setMobileOpen(true)}
        />

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <p className="welcome-label">YOUR WORKSPACE</p>
              <h2>{pageTitle}</h2>
              <p>Keep track of your tasks and make progress every day.</p>
            </div>

            <button className="primary-btn" onClick={handleAddTask}>
              <Plus size={19} />
              Add New Task
            </button>
          </section>

          <section className="stats-grid">
            {statCards.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="stat-card" key={stat.title}>
                  <div className="stat-top">
                    <span>{stat.title}</span>
                    <div className={`stat-icon ${stat.color}`}>
                      <Icon size={21} />
                    </div>
                  </div>

                  <h3>{stat.value}</h3>
                  <p>{stat.detail}</p>
                </div>
              );
            })}
          </section>

          <section className="tasks-section">
            <div className="section-heading">
              <div>
                <h2>
                  {activePage === "Dashboard"
                    ? "Recent Tasks"
                    : activePage}
                </h2>
                <p>Manage and organize your activities.</p>
              </div>

              <button
                className="refresh-btn"
                onClick={loadData}
                title="Refresh tasks"
              >
                <RefreshCw size={17} />
                Refresh
              </button>
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            {loading ? (
              <div className="loading-state">
                <div className="spinner" />
                <p>Loading your tasks...</p>
              </div>
            ) : tasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">
                  <ClipboardList size={35} />
                </div>
                <h3>No tasks found</h3>
                <p>
                  {search
                    ? "Try another search term."
                    : "Create your first task to get started."}
                </p>

                {!search && (
                  <button
                    className="primary-btn"
                    onClick={handleAddTask}
                  >
                    <Plus size={18} />
                    Create Task
                  </button>
                )}
              </div>
            ) : (
              <div className="task-grid">
                {tasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <TaskForm
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
        task={editingTask}
      />
    </div>
  );
}

export default App;
