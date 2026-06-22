export default function Statistics({ title, stats }) {
  return (
    <section className="statistics">
      {title ? <h2 className="title">{title}</h2> : null}

      <ul className="stat-list">
        {stats?.map((item, idx) => (
          <li key={item.label ?? idx} className="item">
            <span className="label">{item.label}</span>
            <span className="percentage">{item.percentage}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
