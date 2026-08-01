function createTaskId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function taskReducer(state, action) {
  switch (action.type) {
    case "add":
      return [
        {
          id: createTaskId(),
          completed: false,
          ...action.payload,
        },
        ...state,
      ];

    case "update":
      return state.map((task) =>
        task.id === action.taskId ? { ...task, ...action.payload } : task,
      );

    case "toggle":
      return state.map((task) =>
        task.id === action.taskId
          ? { ...task, completed: !task.completed }
          : task,
      );

    case "delete":
      return state.filter((task) => task.id !== action.taskId);

    case "clearCompleted":
      return state.filter((task) => !task.completed);

    default:
      return state;
  }
}
