# React Foundations Task Board

This project is a guided React starter that teaches the most important frontend concepts in a small, readable app.

## What you will practice

- Breaking a UI into components
- Passing data with props
- Managing local component state
- Lifting state to a parent component
- Using reducers for more predictable state updates
- Writing a custom hook for persistence
- Handling forms in React
- Rendering lists with keys
- Filtering, searching, and sorting data
- Storing data in `localStorage`
- Calculating derived state from the main data source
- Showing overdue tasks and completion rate as derived UI state

## Files to study first

1. [src/App.jsx](src/App.jsx) - the orchestration layer for reducer state, filters, and derived values.
2. [src/hooks/usePersistentReducer.js](src/hooks/usePersistentReducer.js) - the custom hook that connects state to localStorage.
3. [src/reducers/taskReducer.js](src/reducers/taskReducer.js) - the reducer that keeps task mutations predictable.
4. [src/components/TaskForm.jsx](src/components/TaskForm.jsx) - learn how controlled inputs work.
5. [src/components/TaskFilters.jsx](src/components/TaskFilters.jsx) - see how filters and sorting are isolated into their own component.
6. [src/components/TaskList.jsx](src/components/TaskList.jsx) - see how list rendering and callbacks work.
7. [src/components/TaskStats.jsx](src/components/TaskStats.jsx) - understand derived UI state.

## Run it

```bash
cd 01-react-foundations
npm install
npm run dev
```

## Why this project matters

This app keeps the logic small enough that you can trace every event. When you type into a field, press a button, or filter a task list, the state flow is visible across the reducer, the custom hook, and the rendered components.
