function priorityLabel(priority) {
  // Small helper functions keep rendering logic readable.
  return priority[0].toUpperCase() + priority.slice(1);
}

function formatDueDate(dueDate) {
  if (!dueDate) {
    return "No deadline";
  }

  return new Date(dueDate).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isOverdue(task) {
  if (!task.dueDate || task.completed) {
    return false;
  }

  return new Date(task.dueDate) < new Date(new Date().toDateString());
}

export default function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  return (
    <section className="card list-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Task list</p>
          <h2>What to work on next</h2>
        </div>
        <span className="muted-text">{tasks.length} tasks shown</span>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>No tasks match the current filter.</h3>
          <p>Try changing the search text or status filter.</p>
        </div>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`task-item ${task.completed ? "task-done" : ""}`}
            >
              <div className="task-main">
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.details}</p>
                </div>

                <div className="tag-row">
                  <span className="tag">{task.category}</span>
                  <span className={`tag priority-${task.priority}`}>
                    {priorityLabel(task.priority)}
                  </span>
                  <span
                    className={`tag ${isOverdue(task) ? "tag-overdue" : ""}`}
                  >
                    {formatDueDate(task.dueDate)}
                  </span>
                </div>
              </div>

              <div className="task-actions">
                <button type="button" onClick={() => onToggle(task.id)}>
                  {task.completed ? "Undo" : "Complete"}
                </button>
                <button type="button" onClick={() => onEdit(task)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="danger-button"
                  onClick={() => onDelete(task.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
