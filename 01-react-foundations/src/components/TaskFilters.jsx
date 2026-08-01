export default function TaskFilters({
  searchText,
  statusFilter,
  priorityFilter,
  sortOrder,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  onSortChange,
  onClearCompleted,
}) {
  return (
    <section className="card filters-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Filtering and sorting</p>
          <h2>Shape the task list</h2>
        </div>
        <button
          type="button"
          className="ghost-button"
          onClick={onClearCompleted}
        >
          Clear completed
        </button>
      </div>

      <div className="filters-grid">
        <label>
          Search
          <input
            type="search"
            value={searchText}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search tasks"
          />
        </label>

        <label>
          Status
          <select
            value={statusFilter}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </label>

        <label>
          Priority
          <select
            value={priorityFilter}
            onChange={(event) => onPriorityChange(event.target.value)}
          >
            <option value="all">All</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </label>

        <label>
          Sort by
          <select
            value={sortOrder}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="priority">Priority</option>
          </select>
        </label>
      </div>
    </section>
  );
}
