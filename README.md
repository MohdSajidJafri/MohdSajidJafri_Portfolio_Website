# Mohd Sajid Jafri · Portfolio

Five engineering case studies, an interactive 48-layer WebGL sculpture and a browser-based resume reader. The site uses the Next.js App Router, TypeScript, CSS and locally hosted DM Sans.

## Local development

Use Node.js 22.x and npm from the repository root.

```sh
npm ci
npm run dev
```

For a local production run, use `npm run build` followed by `npm start`. The generated artwork is committed. Run `npm run art` only when updating the sculpture or share graphic.

## Deploy on Vercel

Import the GitHub repository as a single [Next.js project](https://vercel.com/docs/frameworks/full-stack/nextjs). The site reads local content and assets. Contact uses email and clipboard links. The services described in the case studies run independently of the portfolio. No Render service, database, API credentials or separate start command is needed.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | Repository root (`./`) |
| Framework | Next.js |
| Node.js | [22.x](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), declared in `package.json` |
| Install command | `npm ci` for a clean install from the committed lockfile |
| Build command | `npm run build` |
| Output directory | Leave the override disabled so Next.js manages its output |

Both settings in [.env.example](.env.example) are optional. Redeploy after changing either.

- `SITE_URL` sets the HTTPS origin for canonical links, sharing metadata and the sitemap. Production builds fall back to [Vercel’s project production domain](https://vercel.com/docs/environment-variables/system-environment-variables#vercel_project_production_url) when available. If you disable system variables, set the exact public origin without a path. A preview deployment URL is never selected automatically.
- `PUBLIC_RESUME` defaults to `true`. Setting it to `false` hides the links and disables the reader. The PDF in `public/resume/` remains directly accessible as long as the file is deployed. Only commit a copy intended for public distribution.

## Routes and maintenance

Next.js generates each published route from [the project collection](content/projects.ts). Direct visits and refreshes use the same routes. Unknown slugs return a 404. Keep the framework routing defaults.

| Page | Path |
| --- | --- |
| Portfolio | `/` |
| AI Content Automation Pipeline | `/work/content-pipeline` |
| WatchSync | `/work/watchsync` |
| Hostel Connect | `/work/hostel-connect` |
| Writify | `/work/writify` |
| FinSight AI | `/work/finsight-ai` |
| Resume reader | `/resume` |

See the [owner guide](docs/OWNER_HANDOFF.md) for content updates, asset handling and the release checklist.
