import { useState } from "react";
import LineChart from "./LineChart.js";

export default function TrendCard({ metrics: m }) {
  const [showTable, setShowTable] = useState(false);
  return (
    <section className="card" aria-labelledby="h-trend">
      <div className="chead">
        <h2 id="h-trend">Ticket trend</h2>
        <button className="btn ghost" type="button" aria-pressed={showTable} onClick={() => setShowTable(!showTable)}>
          {showTable ? "Show chart" : "Show data table"}
        </button>
      </div>
      {showTable ? (
        <div className="scroll" role="region" aria-label="Trend data table" tabIndex={0} style={{ maxHeight: 260, overflowY: "auto" }}>
          <table style={{ minWidth: 0 }}>
            <thead>
              <tr>{["Date", "Created", "Resolved"].map((h) => <th key={h} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {m.labels.map((label, i) => (
                <tr key={label + i}>
                  <th scope="row">{label}</th>
                  <td>{m.created[i]}</td>
                  <td>{m.resolved[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <>
          <LineChart metrics={m} />
          <ul className="lg">
            <li><span className="sw" />Created</li>
            <li><span className="sw d" />Resolved</li>
          </ul>
        </>
      )}
    </section>
  );
}
