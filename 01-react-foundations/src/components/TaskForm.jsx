import { useEffect, useState } from "react";

const emptyTask = {
  title: "",
  details: "",
  priority: "medium",
  category: "React",
  dueDate: "",
};

export default function TaskForm({ onSave, editingTask, onCancelEdit }) {
  // Keep a local copy of the form fields so typing does not mutate the main list directly.
  const [formState, setFormState] = useState(emptyTask);

  useEffect(() => {
    // When the user clicks Edit, preload the form with the selected task.
    if (editingTask) {
      setFormState({
        title: editingTask.title,
        details: editingTask.details,
        priority: editingTask.priority,
        category: editingTask.category,
        dueDate: editingTask.dueDate || "",
      });
      return;
    }

    // Reset the form when we leave edit mode.
    setFormState(emptyTask);
  }, [editingTask]);

  const updateField = (field, value) => {
    setFormState((currentState) => ({
      ...currentState,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Keep validation simple and visible for learning.
    if (!formState.title.trim()) {
      return;
    }

    onSave(formState);

    // Clear the form after saving a new task.
    setFormState(emptyTask);
  };

  return (
    <section className="card form-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">React basics</p>
          <h2>{editingTask ? "Edit task" : "Create task"}</h2>
        </div>
        {editingTask ? (
          <button type="button" className="ghost-button" onClick={onCancelEdit}>
            Cancel edit
          </button>
        ) : null}
      </div>

      <form className="task-form" onSubmit={handleSubmit}>
        <label>
          Title
          <input
            type="text"
            value={formState.title}
            onChange={(event) => updateField("title", event.target.value)}
            placeholder="Learn React state"
          />
        </label>

        <label>
          Details
          <textarea
            value={formState.details}
            onChange={(event) => updateField("details", event.target.value)}
            placeholder="Write a small description of the task"
            rows="4"
          />
        </label>

        <div className="grid-two">
          <label>
            Priority
            <select
              value={formState.priority}
              onChange={(event) => updateField("priority", event.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>

          <label>
            Category
            <select
              value={formState.category}
              onChange={(event) => updateField("category", event.target.value)}
            >
              <option value="React">React</option>
              <option value="Frontend">Frontend</option>
              <option value="Project">Project</option>
              <option value="Review">Review</option>
            </select>
          </label>
        </div>

        <label>
          Due date
          <input
            type="date"
            value={formState.dueDate}
            onChange={(event) => updateField("dueDate", event.target.value)}
          />
        </label>

        <button type="submit" className="primary-button">
          {editingTask ? "Update task" : "Add task"}
        </button>
      </form>
    </section>
  );
}
