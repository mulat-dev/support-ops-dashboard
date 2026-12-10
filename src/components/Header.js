import { TEAMS } from "../api/mockApi.js";

export default function Header({ phase, stamp, range, setRange, team, setTeam, onRefresh, dark, onToggleTheme }) {
  return (
    <header className="top">
      <div>
        <h1>Support Operations Dashboard</h1>
        <div className="meta">{phase === "ready" ? "Updated at " + stamp + " (simulated data)" : "Simulated data"}</div>
      </div>
      <div className="ctl">
        <div>
          <label htmlFor="rg">Period</label>
          <select id="rg" value={range} onChange={(e) => setRange(Number(e.target.value))}>
            {[7, 14, 30].map((n) => <option key={n} value={n}>Last {n} days</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="tm">Team</label>
          <select id="tm" value={team} onChange={(e) => setTeam(e.target.value)}>
            {["All", ...TEAMS].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <button className="btn ghost" type="button" onClick={onRefresh}>Refresh</button>
        <button className="btn ghost" type="button" aria-pressed={dark} onClick={onToggleTheme}>
          {dark ? "Light mode" : "Dark mode"}
        </button>
      </div>
    </header>
  );
}
