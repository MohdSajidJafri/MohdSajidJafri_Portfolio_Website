# Product image sources

The owner supplied all four 1672 × 941 compositions. The original PNGs remain outside the site.

- WatchSync uses WatchSync Live Watch Party Showcase.png. Its full frame is preserved in public/projects/watchsync/. The separate playback flow in the article illustrates the architecture.
- Hostel Connect uses ChatGPT Image Dec 15, 2026, 11_26_36 PM-1.png. Mask resident names, avatars and the room value before encoding public copies.
- Writify uses Writify Assignment Marketplace Showcase.png. The full composition, including the landing page and illustrative phone view, is preserved under public/projects/writify/.
- FinSight AI uses ChatGPT Image Dec 15, 2026, 11_28_08 PM.png. Financial figures are demo data.
- All phone layouts are illustrative. Keep the labels in content/projects.ts.

Each public/projects/<slug>/ directory holds WebP variants at widths 600, 960, 1200, 1536 and 1672. Sharp uses quality 95, smart subsampling and proportional resizing. The shared Showcase component in components/Work.tsx serves both the work index and article, with the largest image linked for zooming. Update intrinsic dimensions and the URL version when replacing these assets.
