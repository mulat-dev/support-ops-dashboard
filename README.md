# Support Operations Dashboard (React) – Arrowstack Project 2

An executive dashboard for a customer support team: KPIs with period-over-period change, a ticket trend chart, tickets by channel, alerts with an editable SLA threshold, and a sortable, filterable, paged tickets table. All data is simulated.

## Run it
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the build locally
```
Requires Node 18 or newer. Use "Simulate API error" in the footer to demo the error state.

## Dependencies
| Package | Why |
|---|---|
| react, react-dom (^18.3.1) | UI |
| vite, @vitejs/plugin-react (dev) | dev server and build |

The chart is a small hand-built SVG component (`LineChart.js`) so it can carry a title, a description and a data-table alternative. Swapping in Chart.js or Recharts is a listed next step.

## Structure
```
src/
  main.js                  entry point
  App.js                   page state, layout, live announcements
  styles.css               design tokens (light/dark) and styles
  api/mockApi.js           seeded fake data + api(path, params) with 600 ms delay and failure switch
  hooks/useDashboard.js    loads metrics + tickets; phase = loading | error | ready
  components/
    Header.js              title, period/team filters, refresh, theme
    Kpis.js                five KPI cards with change vs previous period
    TrendCard.js           chart card with "Show data table" toggle
    LineChart.js           SVG line chart (created solid, resolved dashed)
    ChannelCard.js         tickets by channel
    Alerts.js              derived alerts + acknowledge
    ThresholdForm.js       validated SLA threshold form
    TicketTable.js         search, filters, sorting, paging
    State.js, Skeleton.js  empty/error panel and loading placeholder
```

## Accessibility notes
Skip link, visible focus, labelled regions, `aria-sort` on sortable columns, a data table for the chart, arrows plus words (not colour alone) for better/worse, live announcements, 44 px targets, reduced-motion and dark-mode support.

## Known limitations
- JavaScript (JSX inside .js files), not TypeScript. No component or unit tests yet.
- Simulated data and no real HTTP. Alerts reset when the threshold is saved.
- Tested by bundling the source with esbuild and React 19 in headless Chromium; `npm install` and `vite build` were not run in the authoring environment.
