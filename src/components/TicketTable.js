import { useMemo, useState } from "react";
import { PRIORITIES, STATUSES } from "../api/mockApi.js";
import State from "./State.js";

const COLUMNS = [["id", "Ticket"], ["title", "Title"], ["team", "Team"], ["priority", "Priority"], ["status", "Status"], ["age", "Age (h)"]];
const RANK = { Low: 0, Medium: 1, High: 2, Urgent: 3 };
const PAGE_SIZE = 8;

export default function TicketTable({ tickets, say }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [sort, setSort] = useState({ key: "age", dir: "desc" });
  const [page, setPage] = useState(1);

  const rows = useMemo(() => {
    const s = query.trim().toLowerCase();
    const list = tickets.filter(
      (t) =>
        (status === "All" || t.status === status) &&
        (priority === "All" || t.priority === priority) &&
        (!s || (t.id + " " + t.title).toLowerCase().includes(s))
    );
    const f = sort.dir === "asc" ? 1 : -1;
    return list.sort((x, y) => {
      const a = sort.key === "priority" ? RANK[x.priority] : x[sort.key];
      const b = sort.key === "priority" ? RANK[y.priority] : y[sort.key];
      return (a < b ? -1 : a > b ? 1 : 0) * f; // priority sorts by severity, not alphabet
    });
  }, [tickets, query, status, priority, sort]);

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const filterChange = (setter) => (e) => { setter(e.target.value); setPage(1); };
  const clear = () => { setQuery(""); setStatus("All"); setPriority("All"); setPage(1); };
  const doSort = (key) => {
    const dir = sort.key === key && sort.dir === "asc" ? "desc" : "asc";
    setSort({ key, dir });
    say("Sorted by " + COLUMNS.find((c) => c[0] === key)[1] + ", " + (dir === "asc" ? "ascending" : "descending"));
  };

  return (
    <section className="card" aria-labelledby="h-tk">
      <div className="chead">
        <h2 id="h-tk">Tickets</h2>
        <span className="meta" role="status" aria-live="polite">{rows.length + " ticket" + (rows.length === 1 ? "" : "s") + " match"}</span>
      </div>
      <div className="filters" role="search" aria-label="Filter tickets">
        <div>
          <label htmlFor="tq">Search</label>
          <input id="tq" type="search" value={query} placeholder="ID or title" onChange={filterChange(setQuery)} />
        </div>
        <div>
          <label htmlFor="ts">Status</label>
          <select id="ts" value={status} onChange={filterChange(setStatus)}>
            {["All", ...STATUSES].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="tp">Priority</label>
          <select id="tp" value={priority} onChange={filterChange(setPriority)}>
            {["All", ...PRIORITIES].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>

      {rows.length ? (
        <>
          <div className="scroll" role="region" aria-label="Tickets table, scrolls sideways on small screens" tabIndex={0}>
            <table>
              <caption className="sr">Support tickets</caption>
              <thead>
                <tr>
                  {COLUMNS.map(([key, label]) => (
                    <th key={key} scope="col" aria-sort={sort.key === key ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
                      <button className="sortbtn" type="button" onClick={() => doSort(key)}>
                        {label}{sort.key === key ? (sort.dir === "asc" ? " ▲" : " ▼") : ""}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((t) => (
                  <tr key={t.id}>
                    <th scope="row">{t.id}</th>
                    <td>{t.title}</td>
                    <td>{t.team}</td>
                    <td>{t.priority}</td>
                    <td>{t.status}</td>
                    <td>{t.age}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <nav className="pager" aria-label="Table pages">
            <button className="btn ghost" type="button" disabled={current <= 1} onClick={() => setPage(current - 1)}>Previous</button>
            <span>{"Page " + current + " of " + pages}</span>
            <button className="btn ghost" type="button" disabled={current >= pages} onClick={() => setPage(current + 1)}>Next</button>
          </nav>
        </>
      ) : (
        <State title="No tickets match" text="Try a different search or clear the filters." action="Clear filters" onAction={clear} />
      )}
    </section>
  );
}
