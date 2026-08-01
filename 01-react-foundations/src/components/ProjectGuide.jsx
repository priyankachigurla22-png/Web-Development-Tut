export default function ProjectGuide({ items }) {
  return (
    <section className="card guide-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">What this project teaches</p>
          <h2>React concepts in depth</h2>
        </div>
      </div>

      <div className="guide-grid">
        {items.map((item) => (
          <article key={item.title} className="guide-item">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
