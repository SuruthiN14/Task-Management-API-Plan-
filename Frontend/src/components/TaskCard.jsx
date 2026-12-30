import {
  CalendarDays,
  Pencil,
  Trash2,
  CircleCheck,
  Clock3,
  Circle,
} from "lucide-react";

function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "No due date";

  const priority = (task.priority || "Medium").toLowerCase();

  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`task-priority ${priority}`}>
          {task.priority || "Medium"} Priority
        </span>

        <div className="task-card-actions">
          <button
            className="task-action-button"
            onClick={() => onEdit(task)}
            title="Edit task"
            aria-label="Edit task"
          >
            <Pencil size={16} />
          </button>

          <button
            className="task-action-button delete-action"
            onClick={() => onDelete(task._id)}
            title="Delete task"
            aria-label="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <h3 className="task-card-title">{task.title}</h3>

      <p className="task-card-description">
        {task.description || "No description provided."}
      </p>

      <div className="task-card-meta">
        <span className="task-category">{task.category || "Other"}</span>
        <span className="task-date">
          <CalendarDays size={15} />
          {formattedDate}
        </span>
      </div>

      <div className="task-card-bottom">
        <span className={`task-status ${task.status?.toLowerCase().replace(" ", "-")}`}>
          {task.status === "Completed" ? (
            <CircleCheck size={15} />
          ) : task.status === "In Progress" ? (
            <Clock3 size={15} />
          ) : (
            <Circle size={15} />
          )}
          {task.status || "Pending"}
        </span>

        <select
          className="task-status-select"
          value={task.status || "Pending"}
          onChange={(event) =>
            onStatusChange(task, event.target.value)
          }
          aria-label={`Change status for ${task.title}`}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
    </article>
  );
}

export default TaskCard;