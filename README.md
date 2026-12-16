![Mohd Sajid Jafri, full-stack developer, beside a sculpted blue S](public/share.png)

[Resume (PDF)](public/resume/public-cv.pdf) · [LinkedIn](https://linkedin.com/in/mohdsajidjafri/) · [GitHub](https://github.com/MohdSajidJafri) · [Email](mailto:sajidjafri86@gmail.com)

# Engineering portfolio

My portfolio documents five projects in automation, real-time systems and web application development. Each case study follows an engineering decision from the problem it solves to the way it works in the product.

This repository contains the portfolio itself, built with **Next.js 16, React 19, TypeScript, CSS and WebGL**. Explore the projects below or jump to [how the portfolio works](#how-the-portfolio-works) and [local setup](#run-locally).

## Selected work

| Project | Engineering focus | Explore |
| --- | --- | --- |
| **AI Content Automation Pipeline** | A scheduled Python workflow turns source footage into narrated Reels, aligns captions with speech and publishes to Instagram and Facebook. | [Source](https://github.com/MohdSajidJafri/OnlyFails) |
| **WatchSync** | A Socket.IO server coordinates YouTube playback across a room. It checks who can control playback, suppresses duplicate events and corrects drift. | [Live app](https://web3-task-mu.vercel.app/) · [Source](https://github.com/MohdSajidJafri/Web3Task) |
| **Hostel Connect** | A mobile-first directory connects resident search to real-time messaging. Students can find peers by expertise or year and start a conversation from a profile. | [Live app](https://hostel-connect-mauve.vercel.app/) |
| **Writify** | In collaboration with Abrar Husain, I built the student and writer interfaces for a university marketplace and contributed to software testing. | [Live app](https://writify-app-huxg.vercel.app/) · [Source](https://github.com/Abrar-Husain-870/WritifyApp) |
| **FinSight AI** | A personal finance dashboard connects transactions to budgets and spending trends through a REST API and Chart.js visualizations. | [Live app](https://fin-sight-kappa.vercel.app/login) |

## How the portfolio works

### One model, two ways to render it

The blue **S** consists of 48 curved layers. The [WebGL renderer](lib/viewer.ts) and the [offline artwork generator](scripts/render-art.mjs) share the same [geometry](lib/fold.mjs). That lets the page display a matching still immediately, then load the interactive renderer when the sculpture enters view. Visitors can drag it or use the rotation buttons. If WebGL fails, the still remains visible.

### Motion follows the reader

[ScrollStory](components/ScrollStory.tsx) reads native scroll position and updates CSS properties for the cover, project panels and contact section. Scrolling backward reverses the sequence. The layout adapts to short screens and reduced-motion preferences, and the case studies remain accessible through ordinary links.

### One project record drives the site

Each entry in [content/projects.ts](content/projects.ts) supplies the homepage, [case study route](app/work/%5Bslug%5D/page.tsx), next-project navigation and [sitemap](app/sitemap.ts). Next.js generates published paths at build time. Drafts stay out of navigation and unknown slugs return a 404.

The [showcase component](components/Work.tsx) offers five WebP sizes for each product image. The homepage loads images lazily, while each article prioritizes its lead image and offers a full-size view. Phone layouts are illustrative adaptations, and the financial figures are demo data.

## Run locally

Use **Node.js 22.x** and npm. The portfolio runs without API keys, a database or any of the services used by the featured projects.

```sh
git clone https://github.com/MohdSajidJafri/MohdSajidJafri_Portfolio_Website.git
cd MohdSajidJafri_Portfolio_Website
npm ci
npm run dev
```

Open [the homepage](http://localhost:3000) or go directly to [the WatchSync case study](http://localhost:3000/work/watchsync) to explore the playback diagram. The [resume reader](http://localhost:3000/resume) supports zoom, fit to width and a separate PDF download.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Create the production build and generate the case study pages. |
| `npm start` | Serve an existing production build locally. |
| `npm run art` | Regenerate the sculpture stills and share graphic after changing the model or artwork. These assets are already committed. |

## Update the portfolio

- **Profile and experience** — Edit [content/profile.ts](content/profile.ts) for the introduction, biography, education, roles, skills, achievements and contact links.
- **Case studies** — Add a unique slug to [content/projects.ts](content/projects.ts), set the display order and mark the entry as published when ready. The article appears at `/work/<slug>`. See the [image guide](docs/PROJECT_IMAGES.md) for asset dimensions and naming.
- **Resume** — Replace [the public PDF](public/resume/public-cv.pdf) with a copy approved for publication and rebuild. The [server page](app/resume/page.tsx) reads it once during generation and passes the data to a [client-side PDF reader](app/resume/Reader.tsx).

## Deploy on Vercel

Import the repository as a single [Next.js project](https://vercel.com/docs/frameworks/full-stack/nextjs) from the repository root on `main`. Use Node.js 22.x, `npm ci` for installation and `npm run build` for the build. Leave the output directory override disabled. The portfolio needs no separate Render service.

Both variables in [.env.example](.env.example) are optional. Redeploy after changing either.

| Variable | Behavior |
| --- | --- |
| `SITE_URL` | Sets the HTTPS origin for canonical links, social images and the sitemap. Production builds fall back to [Vercel’s production domain](https://vercel.com/docs/environment-variables/system-environment-variables#vercel_project_production_url) when available. |
| `PUBLIC_RESUME` | Defaults to `true`. Set it to `false` to hide resume links and disable the reader. **The PDF remains publicly accessible while the file is deployed.** |

[Design system](docs/DESIGN_SYSTEM.md) · [Engineering decisions](docs/DECISIONS.md) · [Maintenance and release checklist](docs/OWNER_HANDOFF.md)
