// Simulated REST backend. Data is generated from a fixed seed so every run is identical.
// `api(path, params)` behaves like fetch: it waits 600 ms and can be made to fail.

export const TEAMS = ["Billing", "Technical", "Account"];
export const PRIORITIES = ["Low", "Medium", "High", "Urgent"];
export const STATUSES = ["Open", "In progress", "Resolved"];
export const CHANNELS = ["Email", "Chat", "Phone"];
const DAYS = 60;

// Set net.fail = true to make every request reject (used by the "Simulate API error" switch).
export const net = { fail: false };

function rng(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const r = rng(42);
const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);

const daily = {};
TEAMS.forEach((t) => {
  daily[t] = Array.from({ length: DAYS }, (_, i) => {
    const created = Math.round(20 + r() * 18 + (i % 7 > 4 ? -8 : 0));
    const slump = i > DAYS - 9 ? -3 : 0;
    return {
      created,
      resolved: Math.max(0, created - 4 + Math.round(r() * 9) + slump),
      frt: Math.round(18 + r() * 22 + (i > DAYS - 6 ? 9 : 0)),
      sla: Math.min(99, Math.round(84 + r() * 14 - (i > DAYS - 6 ? 7 : 0))),
      csat: +(3.8 + r() * 1.1).toFixed(1),
    };
  });
});

const TITLES = [
  "Cannot log in", "Refund not received", "Invoice mismatch", "App crashes on start",
  "Update payment method", "Export is slow", "Two-factor reset", "Duplicate charge",
  "Email not arriving", "Change account owner", "Page shows error 500", "Close my account",
];
const tickets = Array.from({ length: 64 }, (_, i) => ({
  id: "T-" + (1001 + i),
  title: TITLES[Math.floor(r() * TITLES.length)],
  team: TEAMS[Math.floor(r() * 3)],
  priority: PRIORITIES[Math.min(3, Math.floor(r() * r() * 4.6))],
  status: STATUSES[Math.floor(r() * 3)],
  channel: CHANNELS[Math.floor(r() * 3)],
  age: 1 + Math.floor(r() * 120),
}));

function aggregate(team, from, to) {
  const ts = team === "All" ? TEAMS : [team];
  const days = [];
  for (let i = from; i < to; i++) {
    const row = ts.map((t) => daily[t][i]);
    const created = sum(row, (x) => x.created);
    days.push({
      created,
      resolved: sum(row, (x) => x.resolved),
      frt: sum(row, (x) => x.frt * x.created) / created,
      sla: sum(row, (x) => x.sla * x.created) / created,
      csat: sum(row, (x) => x.csat) / row.length,
    });
  }
  return days;
}

function kpis(d) {
  const created = sum(d, (x) => x.created);
  return {
    created,
    resolved: sum(d, (x) => x.resolved),
    frt: Math.round(sum(d, (x) => x.frt * x.created) / created),
    sla: +(sum(d, (x) => x.sla * x.created) / created).toFixed(1),
    csat: +(sum(d, (x) => x.csat) / d.length).toFixed(2),
  };
}

const routes = {
  "/api/metrics": ({ range, team }) => {
    const cur = aggregate(team, DAYS - range, DAYS);
    const prev = aggregate(team, DAYS - 2 * range, DAYS - range);
    const today = new Date();
    const labels = cur.map((_, i) => {
      const d = new Date(today);
      d.setDate(d.getDate() - (range - 1 - i));
      return d.toLocaleDateString("en", { month: "short", day: "numeric" });
    });
    const list = tickets.filter((t) => team === "All" || t.team === team);
    return {
      range,
      kpi: kpis(cur),
      prev: kpis(prev),
      open: list.filter((t) => t.status !== "Resolved").length,
      labels,
      created: cur.map((x) => x.created),
      resolved: cur.map((x) => x.resolved),
      channels: CHANNELS.map((c) => ({ name: c, n: list.filter((t) => t.channel === c).length })),
    };
  },
  "/api/tickets": ({ team }) => tickets.filter((t) => team === "All" || t.team === team),
};

export function api(path, params) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (net.fail) reject(new Error("503 Service Unavailable"));
      else resolve(JSON.parse(JSON.stringify(routes[path](params)))); // JSON round-trip, like a real response
    }, 600);
  });
}
