// These starter tasks give the app something useful to render on first load.
export const seedTasks = [
  {
    id: "task-1",
    title: "Learn component composition",
    details:
      "Break a UI into small reusable pieces and pass data through props.",
    priority: "high",
    dueDate: "2026-08-03",
    category: "React",
    completed: false,
  },
  {
    id: "task-2",
    title: "Practice API fetching",
    details: "Use useEffect to load data and keep loading states visible.",
    priority: "medium",
    category: "Frontend",
    dueDate: "2026-08-05",
    completed: true,
  },
  {
    id: "task-3",
    title: "Build a tiny dashboard",
    details: "Show counts, filters, and forms in one small app.",
    priority: "low",
    category: "Project",
    dueDate: "2026-08-08",
    completed: false,
  },
];
