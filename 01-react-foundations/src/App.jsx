import { useMemo, useState } from "react";
import ProjectGuide from "./components/ProjectGuide";
import TaskFilters from "./components/TaskFilters";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskStats from "./components/TaskStats";
import { seedTasks } from "./data/seedTasks";
import usePersistentReducer from "./hooks/usePersistentReducer";
import taskReducer from "./reducers/taskReducer";

const storageKey = "react-foundations-task-board";

const projectGuideItems = [
  {
    title: "State management",
    description:
      "Use a reducer to keep task mutations predictable as the feature set grows.",
  },
  {
    title: "Controlled forms",
    description:
      "Keep every input synced to React state so the form behaves consistently.",
  },
  {
    title: "Derived UI state",
    description:
      "Compute filters, counts, overdue tasks, and completion rate from the source data.",
  },
  {
    title: "Persistence",
    description:
      "Save the task list to localStorage so the app survives a refresh.",
  },
];

function isOverdueTask(task) {
  if (!task.dueDate || task.completed) {
    return false;
  }

  return new Date(task.dueDate) < new Date(new Date().toDateString());
}

export default function App() {
  const [tasks, dispatch] = usePersistentReducer(
    taskReducer,
    seedTasks,
    storageKey,
  );
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [editingTask, setEditingTask] = useState(null);

  const filteredTasks = useMemo(() => {
    const nextTasks = tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchText.toLowerCase()) ||
        task.details.toLowerCase().includes(searchText.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "completed" && task.completed) ||
        (statusFilter === "active" && !task.completed);

      const matchesPriority =
        priorityFilter === "all" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });

    if (sortOrder === "priority") {
      const priorityRank = { high: 0, medium: 1, low: 2 };
      return [...nextTasks].sort(
        (leftTask, rightTask) =>
          priorityRank[leftTask.priority] - priorityRank[rightTask.priority],
      );
    }

    return [...nextTasks].sort((leftTask, rightTask) => {
      const leftDate = leftTask.dueDate ? new Date(leftTask.dueDate) : null;
      const rightDate = rightTask.dueDate ? new Date(rightTask.dueDate) : null;

      if (!leftDate && !rightDate) {
        return 0;
      }

      if (!leftDate) {
        return sortOrder === "newest" ? 1 : -1;
      }

      if (!rightDate) {
        return sortOrder === "newest" ? -1 : 1;
      }

      return sortOrder === "newest"
        ? rightDate.getTime() - leftDate.getTime()
        : leftDate.getTime() - rightDate.getTime();
    });
  }, [tasks, searchText, statusFilter, priorityFilter, sortOrder]);

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;
    const overdue = tasks.filter((task) => isOverdueTask(task)).length;

    return {
      total: tasks.length,
      completed,
      active: tasks.length - completed,
      overdue,
      completionRate:
        tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100),
    };
  }, [tasks]);

  const saveTask = (taskData) => {
    if (editingTask) {
      // Update by id so the list keeps the same shape after edits.
      dispatch({
        type: "update",
        taskId: editingTask.id,
        payload: taskData,
      });
      setEditingTask(null);
      return;
    }

    // Add a new task to the top of the list so new learning items stand out.
    dispatch({ type: "add", payload: taskData });
  };

  const toggleTask = (taskId) => {
    dispatch({ type: "toggle", taskId });
  };

  const deleteTask = (taskId) => {
    dispatch({ type: "delete", taskId });

    if (editingTask?.id === taskId) {
      setEditingTask(null);
    }
  };

  const clearCompleted = () => {
    dispatch({ type: "clearCompleted" });
  };

  return (
    <main className="page-shell">
      <div className="background-orb background-orb-left" />
      <div className="background-orb background-orb-right" />

      <ProjectGuide items={projectGuideItems} />

      <section className="hero card">
        <div>
          <p className="eyebrow">Learning project 01</p>
          <h1>React Task Board</h1>
          <p className="hero-copy">
            This small app is built to teach state, props, reducers, forms,
            filters, persistence, and readable component structure in one place.
          </p>
        </div>
      </section>

      <TaskFilters
        searchText={searchText}
        statusFilter={statusFilter}
        priorityFilter={priorityFilter}
        sortOrder={sortOrder}
        onSearchChange={setSearchText}
        onStatusChange={setStatusFilter}
        onPriorityChange={setPriorityFilter}
        onSortChange={setSortOrder}
        onClearCompleted={clearCompleted}
      />

      <TaskStats
        total={stats.total}
        completed={stats.completed}
        active={stats.active}
        overdue={stats.overdue}
        completionRate={stats.completionRate}
      />

      <div className="workspace-grid">
        <TaskForm
          onSave={saveTask}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onEdit={setEditingTask}
          onDelete={deleteTask}
        />
      </div>
    </main>
  );
}
