# A3M Biz

AI operating systems for every industry, by [A3M](https://www.thea3m.com).
The landing page plus 87 live industry dashboards ("desks"), each with its own
screens, data, workflows and AI agents. All companies shown are fictional.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things are

| | |
|---|---|
| Landing page | `src/app/page.tsx`, `src/components/platform/*` |
| Industry catalogue | `src/content/industries.ts` |
| Dashboards | `src/components/desk/industries/<slug>.tsx`, registered in `src/components/desk/registry.ts`, served at `/industries/<slug>` |
| Gallery previews | `previewSpecs` in `src/components/platform/live-preview.tsx` |
| Brand | `public/a3m-logo.webp`, `src/components/funnel/logo.tsx`, `src/app/icon.png`, `public/og.jpg` |

Brand palette (from thea3m.com): black `#0a0809` / `#120e10`, A3M red `#e31e24`,
brass `#b89a6e`, light page `#f6f4f4`. Type: Instrument Sans.

Set `NEXT_PUBLIC_SITE_URL` to the production domain so share links and the sitemap use it.
