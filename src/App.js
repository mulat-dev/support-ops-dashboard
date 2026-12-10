import { useEffect, useState } from "react";
import { net } from "./api/mockApi.js";
import { useDashboard } from "./hooks/useDashboard.js";
import Header from "./components/Header.js";
import Kpis from "./components/Kpis.js";
import TrendCard from "./components/TrendCard.js";
import ChannelCard from "./components/ChannelCard.js";
import Alerts from "./components/Alerts.js";
import ThresholdForm from "./components/ThresholdForm.js";
import TicketTable from "./components/TicketTable.js";
import State from "./components/State.js";
import Skeleton from "./components/Skeleton.js";

export default function App() {
  const [range, setRange] = useState(14);
  const [team, setTeam] = useState("All");
  const [dark, setDark] = useState(false);
  const [simulateFail, setSimulateFail] = useState(false);
  const [threshold, setThreshold] = useState(90);
  const [acknowledged, setAcknowledged] = useState([]);
  const [live, setLive] = useState("");

  const { phase, data, stamp, reload } = useDashboard(range, team, simulateFail);

  // Re-announce even when the same text is sent twice.
  const say = (msg) => {
    setLive("");
    setTimeout(() => setLive(msg), 50);
  };

  useEffect(() => { net.fail = simulateFail; }, [simulateFail]);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; }, [dark]);
  useEffect(() => { if (phase === "error") say("The dashboard failed to load."); }, [phase]);

  return (
    <>
      <a className="skip" href="#main">Skip to dashboard</a>
      <Header phase={phase} stamp={stamp} range={range} setRange={setRange} team={team} setTeam={setTeam}
        onRefresh={reload} dark={dark} onToggleTheme={() => setDark(!dark)} />

      <main id="main" tabIndex={-1} aria-busy={phase === "loading"}>
        {phase === "loading" && (
          <div aria-hidden="true">
            <div className="grid kpis">{[1, 2, 3, 4, 5].map((i) => <Skeleton key={i} height={110} />)}</div>
            <div className="grid two"><Skeleton height={300} /><Skeleton height={300} /></div>
            <Skeleton height={300} />
            <p className="sr" role="status">Loading dashboard</p>
          </div>
        )}
        {phase === "error" && (
          <State error title="We couldn’t load the dashboard"
            text="The data service did not respond. Check your connection and try again."
            action="Try again" onAction={reload} />
        )}
        {phase === "ready" && (
          <>
            <h2 className="sr">Overview</h2>
            <Kpis metrics={data.metrics} />
            <div className="grid two">
              <TrendCard metrics={data.metrics} />
              <ChannelCard metrics={data.metrics} />
            </div>
            <div className="grid two2">
              <Alerts metrics={data.metrics} tickets={data.tickets} threshold={threshold}
                acknowledged={acknowledged}
                onAcknowledge={(id) => { setAcknowledged([...acknowledged, id]); say("Alert acknowledged"); }} />
              <ThresholdForm threshold={threshold}
                onSave={(n) => { setThreshold(n); setAcknowledged([]); say("Threshold saved"); }} />
            </div>
            <TicketTable tickets={data.tickets} say={say} />
          </>
        )}
      </main>

      <footer>
        <p className="meta">
          Demo dashboard for the Arrowstack frontend internship. All data is simulated.{" "}
          <button className="link" type="button" aria-pressed={simulateFail} onClick={() => setSimulateFail(!simulateFail)}>
            {"Simulate API error: " + (simulateFail ? "on" : "off")}
          </button>
        </p>
      </footer>
      <div className="sr" role="status" aria-live="polite">{live}</div>
    </>
  );
}
