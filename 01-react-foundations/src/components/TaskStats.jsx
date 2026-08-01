export default function TaskStats({
  total,
  completed,
  active,
  overdue,
  completionRate,
}) {
  return (
    <section className="stats-grid">
      {/* These cards show derived state, which is a core React concept. */}
      <article className="card stat-card">
        <p className="eyebrow">Total</p>
        <strong>{total}</strong>
      </article>

      <article className="card stat-card">
        <p className="eyebrow">Completed</p>
        <strong>{completed}</strong>
      </article>

      <article className="card stat-card">
        <p className="eyebrow">Active</p>
        <strong>{active}</strong>
      </article>

      <article className="card stat-card">
        <p className="eyebrow">Overdue</p>
        <strong>{overdue}</strong>
      </article>

      <article className="card stat-card">
        <p className="eyebrow">Completion rate</p>
        <strong>{completionRate}%</strong>
      </article>
    </section>
  );
}
