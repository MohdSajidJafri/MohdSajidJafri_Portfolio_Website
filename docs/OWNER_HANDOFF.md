# Owner guide
Runtime, visual and functional testing are reserved for the owner.

## Local use
From the repository root, use Node.js 22.x and npm. For a fresh checkout in PowerShell, run

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:3000 or the address reported in your terminal. Stop the server with Ctrl+C. Use the following for your own production evaluation.

```powershell
npm.cmd run build
npm.cmd run start
```

## Configuration and publication
No secrets or services are required. Copy .env.example to .env.local for local configuration. Set matching environment values on the production host and rebuild after changes.

| Setting | Default | Owner action |
| --- | --- | --- |
| SITE_URL | Vercel production domain when available in production | Optionally set the exact public HTTPS origin without a path, query or fragment. This enables canonical URLs, absolute sharing images, sitemap entries and the robots sitemap reference. |
| PUBLIC_RESUME | true | With public/resume/public-cv.pdf present at build time, the header and View links open /resume in a new tab. The page embeds the file data for React-PDF without a separate PDF request. Download PDF uses the file URL directly. Rebuild after replacing the file. Set this flag to false to hide the links. |

**Every file in public/ is directly downloadable, including PDFs with disabled links.** Remove any private address, phone and document metadata before copying a resume there. Remove the file and redeploy to withdraw public access. Keep the original outside the project. The filename exception in .gitignore only covers that single public PDF.

Use the [Vercel settings in the README](../README.md#deploy-on-vercel). Next.js manages page generation, routing, image optimization and response headers. No separate backend is required. The owner runs every Git push and deployment.

Keep the PDF.js worker version in package.json aligned with the pdfjs-dist version required by react-pdf when upgrading. The client reader imports the worker directly. The server reads the public file during page generation, so replacing the PDF requires a new build.

## Update the portfolio
- Edit content/profile.ts for name, short introduction, email, social URLs, time zone, role, About, education, experience, distinctions and skills. Development roles use labeled work entries. Research roles use a question, overview, experimental details and a comparison with two text inputs, two representations, a classifier and metric definitions. Keep experience IDs stable for links such as #amu. Each capability can link to a relevant example. Update those links when changing a slug.
- For a real portrait, put an approved image under public/images/ and replace the null portrait with an object containing src, width, height and alt. Use a root-relative path such as /images/portrait.webp. Original dimensions reserve space. An omitted portrait keeps the text-led composition.
- Update the reported figures inside the relevant project outcomes array. Do not present historic results as live measurements. The local time is the only clock-based information.

### Add a project
1. In content/projects.ts duplicate an object inside entries. Choose a unique stable id and URL slug using lowercase letters, digits and hyphens. Start with status draft. Supply title, subtitle, optional date, category, summary, description, technologies, order and featured.
2. Set links to public label/href pairs. Use process for ordered title/detail explanations and sections for title/body article paragraphs. Add optional figure/label outcomes only when supported. Omit unused fields. The default aperture illustration requires no new asset.
3. Store approved images in public/projects/your-slug/ and list them in media. Each object takes src, width, height, alt and optional caption. The article renders the gallery after the article text. Check image rights, on-screen personal information and hidden metadata first.
4. Use pipeline, network or ledger only for a matching concept. Those illustrations have seven, three and four stages respectively. For bespoke artwork extend Diagram and the illustrations mapping in components/Plate.tsx, then add the associated styles/work.css treatment. The optional stage index is zero-based. Keep the process explanation usable without the graphic.
5. Set status to published. Lower order values appear first. Featured projects get illustrated spreads, others appear under More work. Published entries automatically participate in /work/[slug], next-project navigation and the configured sitemap. Rebuild for publication.

### Replace a product showcase
WatchSync, Hostel Connect, Writify and FinSight AI use the optional showcase field in content/projects.ts. Set directory, alt and caption. Keep the caption clear about illustrative mobile layouts and demo data. Use the relevant directory under public/projects/ and provide showcase-600.webp, showcase-960.webp, showcase-1200.webp, showcase-1536.webp and showcase-1672.webp with the same proportions as the 1672 × 941 source. Keep originals with personal data outside public/. See [image sources](PROJECT_IMAGES.md).

The same files appear in the work index and case studies. The article links directly to the 1672px version for zooming. Process disclosures follow the image. To use a stage illustration instead, remove showcase and set visual to a matching diagram.

### Update the visual identity
The aperture images in public/art/ and public/share.png ship with the source. Regenerate with `npm.cmd run art` only after changing the model or sharing layout. The share lettering in scripts/render-art.mjs is separate from the profile and uses a locally available Arial or sans-serif substitute. The favicon lives in app/icon.svg. Site type comes from the installed Fontsource DM Sans package, licensed under the SIL Open Font License. No remote font service is needed.

## Assumptions and open items
The site reflects the original directive’s facts, including the ongoing degree, reported results and historical competition ratings. Confirm them against your current resume before release. The owner supplied a resume. The public copy omits the street address, postal code and phone number. No portrait or domain was provided. The owner supplied the current WatchSync, Hostel Connect, Writify and FinSight product mockups. The pipeline remains conceptual. No contact backend, analytics or deployment has been added. Clipboard copying depends on browser permissions and a secure context. The email remains selectable and linked. Graphics, browser-specific transitions, layout, live links and package/runtime compatibility remain unverified.

## WatchSync
WatchSync follows the AI Content Automation Pipeline and leads to Hostel Connect. The date is omitted until supplied. Its showcase remains the primary artwork. With both showcase and visual configured, the article displays the interactive diagram after the introduction. Keep the process entries in content/projects.ts in the same order as the examples in components/Playback.tsx. The diagrams explain the supplied design and use no live room data. The test suite is described from the owner's brief.

### Edit skill icons
In content/profile.ts, each skill is a pair such as ["python", "Python"]. The first value is a symbol ID in public/icons/skills.svg and the second is the visible label. Keep labels readable without icons. Use the brand mark for a product and a small line symbol for a general concept. Keep source credits in public/icons/skills-license.txt.

## Writify
Writify follows Hostel Connect and leads to FinSight AI. No date was supplied. The collaboration field in content/projects.ts records the collaborator, individual role and grouped project tools. The journey field defines the responsive sequence. Preserve Abrar Husain’s credit and distinguish Sajid’s end-to-end UI ownership and testing involvement from the team’s full stack. The test descriptions reflect the supplied brief and make no individual test authorship or pass-rate claims.

## Scroll motion
The homepage coordinates the cover, navigation, selected work, AMU research diagram and contact through components/ScrollStory.tsx and styles/scroll.css. The AMU illustration and setup table live in components/ResearchDiagram.tsx and styles/research.css. The aperture uses lib/aperture.ts and responsive WebP layers. No extra package, configuration or generation step is needed for deployment. See the [aperture notes and test matrix](APERTURE.md) for mobile behavior, quality levels and performance goals.

## Manual checklist for the owner
- [ ] Review both role headers and the three ExcelR responsibilities on desktop, tablet and phone. Jump from Text classification to the AMU internship. Reverse the scroll as the plane unfolds, expand Experimental setup and rotate the device. Check that the four combinations remain readable and the diagram stays aligned.
- [ ] Switch metrics by touch and keyboard. Precision should ring hollow points above the plane and Recall should ring filled points below it. Check that the legend and explanation change together. With reduced motion the completed illustration should remain visible and both metrics should still work.
- [ ] Follow Hostel Connect to /work/writify and then FinSight AI. Check the credit, both links, full-size artwork, five journey steps, technology groups and fourth scroll scene on wide and narrow screens.
- [ ] Follow the pipeline’s next link to /work/watchsync and continue to Hostel Connect. Check both external links, the second scroll scene, full-size artwork and the four example disclosures with and without motion.
- [ ] Scroll slowly, reverse halfway through the aperture opening and jump rapidly from the cover to contact. Check that all four product images open fully, each project releases naturally and the footer finishes drawing.
- [ ] Try direct links to Work, Experience and Contact, keyboard focus in both directions and browser Back from each case study. Resize across the stacked layout, rotate a phone, zoom text and change reduced motion mid-page. Check that no links or captions are covered.
- [ ] Compare all four product shots to your source screens at full size, including text fidelity, student anonymity, illustrative mobile captions, demo values, framing and native disclosure steps.
- [ ] Run the local and production commands. Check terminal and console errors and confirm every article opens directly and on refresh.
- [ ] Read all public facts against your records. Open the repository, live projects, profiles and email link. Check copy success and denied permissions. Open the navigation resume link and use View resume and Download PDF in About Me and Contact. Confirm View opens /resume without a download, zoom and Fit width respond, and only Download PDF saves the file. Check document layout, links and redactions before release.
- [ ] Inspect 320px phones through ultrawide screens, tablet, landscape, high zoom and large text. Check name wrapping, navigation offsets, article order, position on back navigation and illustration scale.
- [ ] Use keyboard alone for skip, navigation, article links, disclosures and copy. Check focus visibility, reading order, screen reader names, touch scrolling, color contrast and reduced motion.
- [ ] Check the single assembled image with reduced motion. Disable JavaScript and check the introduction, work, anchors, PDF download and disclosures.
- [ ] Check slow loading, route transitions, unknown project and recovery paths. Try more than one browser. Evaluate performance and accessibility with your preferred tools.
- [ ] With production configuration, inspect titles, canonical URLs, schema, /robots.txt, /sitemap.xml, /share.png and social sharing previews. Confirm no private files or drafts are exposed.
