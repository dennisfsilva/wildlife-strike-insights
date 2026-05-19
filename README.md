# Wildlife Strike Insights

An analytics dashboard and structured pilot reporting form built on top of the
[FAA Wildlife Strike Database](https://wildlife.faa.gov). The dashboard surfaces
risk patterns by wildlife size, season, species and warning-system effectiveness;
the report form captures structured fields that target the exact data-quality
gaps the dashboard highlights.

Built as a portfolio project by **Dennis Silva**.

## What it does

- **Dashboard** (`/dashboard`) reads 25k+ rows directly from the FAA CSV at
  build time and computes every metric from the raw data: yearly trend, damage
  rate by wildlife size, seasonality, top damaging species, and warning-system
  effectiveness.
- **Pilot Report** (`/report`) is a 4-step structured form. It demonstrates how
  the issues found in the dataset (cost contradictions, unknown species,
  free-text observations) can be prevented at the source through conditional
  logic and structured fields.
- **Data quality story** ties the two together: the dashboard exposes three
  problems in the existing data, and the report form shows how each one is
  addressed by better capture.

## Tech stack

- **Next.js 16** (App Router) with React 19 and React Server Components
- **TypeScript** end-to-end
- **Tailwind CSS v4** with **shadcn/ui** primitives
- **react-hook-form** + **Zod** for form state and validation
- **lucide-react** for icons
- Custom CSV parser and data-processing pipeline (no chart libraries; every
  visualisation is composed from semantic HTML and Tailwind utilities)

## Running locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The root path redirects to
`/dashboard`. The dataset (`public/Bird_strikes.csv`) is read at build time, so
metrics are static and fast to render.

```bash
pnpm build     # production build
pnpm start     # serve the production build
pnpm lint      # eslint
```

## Project layout

```
app/                 Next.js App Router pages (dashboard, report)
components/
  AppHeader.tsx      shared sticky header with project brand
  AppFooter.tsx      shared footer with author credit and dataset attribution
  dashboard/         analytics widgets (charts, hero metrics, callouts)
  report/            multi-step pilot reporting form
  ui/                shadcn/ui primitives
lib/
  csv-parser.ts      streaming CSV parser
  data-processor.ts  aggregation pipeline (size, season, species, warnings)
  get-data.ts        cached file read + processing
  site-config.ts     project-level brand and author config
public/              dataset and static assets
```

## Notes

This is an MVP for showcase purposes. There is no persistence layer: the report
form simulates submission client-side, and all dashboard metrics are computed at
build time from the CSV. The focus is on data modelling, UI composition and
making the analytics tell a coherent story.

## Author

**Dennis Silva** · [GitHub](https://github.com/dennisfsilva) · [LinkedIn](https://linkedin.com/in/dennisfsilva)
