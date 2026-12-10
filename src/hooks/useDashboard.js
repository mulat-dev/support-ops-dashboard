import { useCallback, useEffect, useState } from "react";
import { api } from "../api/mockApi.js";

/** Loads metrics + tickets. phase: "loading" | "error" | "ready". Reloads when range, team or `reloadKey` change. */
export function useDashboard(range, team, reloadKey) {
  const [phase, setPhase] = useState("loading");
  const [data, setData] = useState(null);
  const [stamp, setStamp] = useState("");

  const load = useCallback(() => {
    let active = true;
    setPhase("loading");
    Promise.all([api("/api/metrics", { range, team }), api("/api/tickets", { team })])
      .then(([metrics, tickets]) => {
        if (!active) return;
        setData({ metrics, tickets });
        setPhase("ready");
        setStamp(new Date().toLocaleTimeString("en", { hour: "2-digit", minute: "2-digit" }));
      })
      .catch(() => {
        if (active) setPhase("error");
      });
    return () => {
      active = false; // ignore responses from a superseded request
    };
  }, [range, team, reloadKey]);

  useEffect(load, [load]);
  return { phase, data, stamp, reload: load };
}
