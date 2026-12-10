/** Alerts are derived from the metrics, the tickets and the user's SLA threshold. */
export function buildAlerts(metrics, tickets, threshold) {
  const alerts = [];
  if (metrics.kpi.sla < threshold) {
    alerts.push({ id: "sla", severity: "Critical", text: "SLA compliance is " + metrics.kpi.sla + "%, below your " + threshold + "% threshold." });
  }
  const urgent = tickets.filter((t) => t.priority === "Urgent" && t.status !== "Resolved" && t.age > 24).length;
  if (urgent) {
    alerts.push({ id: "urg", severity: "Warning", text: urgent + " urgent ticket" + (urgent > 1 ? "s are" : " is") + " open for more than 24 hours." });
  }
  if (metrics.kpi.created > metrics.kpi.resolved) {
    alerts.push({ id: "bl", severity: "Warning", text: "Backlog is growing: " + metrics.kpi.created + " created vs " + metrics.kpi.resolved + " resolved in this period." });
  }
  return alerts;
}

export default function Alerts({ metrics, tickets, threshold, acknowledged, onAcknowledge }) {
  const alerts = buildAlerts(metrics, tickets, threshold);
  return (
    <section className="card" aria-labelledby="h-al">
      <div className="chead"><h2 id="h-al">Alerts</h2></div>
      {alerts.length ? (
        alerts.map((a) => (
          <div className="alert" key={a.id}>
            <span className={"tag " + a.severity}>{a.severity}</span>
            <span>{a.text}</span>
            {acknowledged.includes(a.id) ? (
              <span className="meta">Acknowledged</span>
            ) : (
              <button className="btn ghost" type="button" aria-label={"Acknowledge alert: " + a.text} onClick={() => onAcknowledge(a.id)}>
                Acknowledge
              </button>
            )}
          </div>
        ))
      ) : (
        <p className="ok" style={{ minHeight: 0 }}>No active alerts. All checks are within thresholds.</p>
      )}
    </section>
  );
}
