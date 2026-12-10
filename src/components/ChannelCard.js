export default function ChannelCard({ metrics: m }) {
  const max = Math.max(1, ...m.channels.map((c) => c.n));
  return (
    <section className="card" aria-labelledby="h-ch">
      <div className="chead"><h2 id="h-ch">Tickets by channel</h2></div>
      <ul className="bars">
        {m.channels.map((c) => (
          <li key={c.name}>
            <span>{c.name}</span>
            <span className="bar" aria-hidden="true"><i style={{ width: (c.n / max) * 100 + "%" }} /></span>
            <strong>{c.n}</strong>
          </li>
        ))}
      </ul>
      <p className="meta">All tickets for the selected team.</p>
    </section>
  );
}
