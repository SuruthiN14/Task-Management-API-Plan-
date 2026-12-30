
import {
  CalendarDays,
  Pencil,
  Trash2,
  Flag,
  Folder
} from "lucide-react";

function TaskCard({ task, onEdit, onDelete }) {
  const statusClass = task.status.toLowerCase().replace(" ", "-");
  const priorityClass = task.priority.toLowerCase();

  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "No due date";

  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`status-badge ${statusClass}`}>
          {task.status}
        </span>

        <div className="task-actions">
          <button onClick={() => onEdit(task)} aria-label="Edit task">
            <Pencil size={17} />
          </button>

          <button
            className="delete-icon"
            onClick={() => onDelete(task._id)}
            aria-label="Delete task"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>

      <h3>{task.title}</h3>

      <p className="task-description">
        {task.description || "No description provided."}
      </p>

      <div className="task-category">
        <Folder size={14} />
        {task.category || "Other"}
      </div>

      <div className="task-card-bottom">
        <span className={`priority-label ${priorityClass}`}>
          <Flag size={14} />
          {task.priority} Priority
        </span>

        <span className="task-date">
          <CalendarDays size={15} />
          {formattedDate}
        </span>
      </div>
    </article>
  );
}
export default TaskCard;
