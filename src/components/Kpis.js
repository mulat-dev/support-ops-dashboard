function Delta({ cur, prev, higherIsBetter, days }) {
  const diff = cur - prev;
  if (diff === 0) return <span className="meta">No change vs previous {days} days</span>;
  const pct = prev ? Math.abs((diff / prev) * 100).toFixed(1) : "0.0";
  const better = diff >= 0 === higherIsBetter;
  // Arrow + words, so meaning never depends on colour alone.
  return (
    <span className={better ? "good" : "bad"}>
      {(diff > 0 ? "▲ " : "▼ ") + pct + "% " + (diff > 0 ? "up" : "down") + " (" + (better ? "better" : "worse") + ") vs previous " + days + " days"}
    </span>
  );
}

export default function Kpis({ metrics }) {
  const { kpi: k, prev: p, range: n, open } = metrics;
  const items = [
    ["Tickets created", k.created, p.created, false, ""],
    ["Open backlog", open, null, false, ""],
    ["Avg first response", k.frt, p.frt, false, " min"],
    ["SLA compliance", k.sla, p.sla, true, "%"],
    ["CSAT (out of 5)", k.csat, p.csat, true, ""],
  ];
  return (
    <ul className="grid kpis" style={{ listStyle: "none", padding: 0, margin: "0 0 14px" }} aria-label="Key performance indicators">
      {items.map(([label, value, prev, higherIsBetter, unit]) => (
        <li key={label} className="card kpi">
          <div className="meta">{label}</div>
          <div className="v">{value + unit}</div>
          {prev == null
            ? <span className="meta">Right now</span>
            : <Delta cur={value} prev={prev} higherIsBetter={higherIsBetter} days={n} />}
        </li>
      ))}
    </ul>
  );
}
