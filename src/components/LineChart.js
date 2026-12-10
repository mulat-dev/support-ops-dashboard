const W = 600, H = 230, L = 42, B = 28, T = 10, R = 10;

/** Hand-built SVG line chart: created (solid) vs resolved (dashed). */
export default function LineChart({ metrics: m }) {
  const all = [...m.created, ...m.resolved];
  const max = Math.ceil(Math.max(...all) / 10) * 10;
  const n = m.labels.length;
  const x = (i) => L + (n > 1 ? (i * (W - L - R)) / (n - 1) : 0);
  const y = (v) => T + (H - T - B) * (1 - v / max);
  const path = (a) => a.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(max * f));
  const desc =
    "Over " + n + " days, created tickets ranged from " + Math.min(...m.created) + " to " + Math.max(...m.created) +
    " and resolved from " + Math.min(...m.resolved) + " to " + Math.max(...m.resolved) +
    " per day. Use the data table for exact values.";

  return (
    <svg className="chart" viewBox={"0 0 " + W + " " + H} role="img" aria-labelledby="lct lcd">
      <title id="lct">Daily tickets created and resolved</title>
      <desc id="lcd">{desc}</desc>
      {ticks.map((t) => (
        <g key={t}>
          <line className="gl" x1={L} x2={W - R} y1={y(t)} y2={y(t)} />
          <text className="ax" x={L - 6} y={y(t) + 4} textAnchor="end">{t}</text>
        </g>
      ))}
      {[0, Math.floor((n - 1) / 2), n - 1].map((i) => (
        <text key={i} className="ax" x={x(i)} y={H - 8} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"}>
          {m.labels[i]}
        </text>
      ))}
      <path className="l1" d={path(m.created)} fill="none" strokeWidth="2.5" />
      <path className="l2" d={path(m.resolved)} fill="none" strokeWidth="2.5" />
    </svg>
  );
}
