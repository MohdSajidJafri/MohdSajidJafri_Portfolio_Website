# The aperture

The opening object brings five parts into alignment. Three slashes on the outer shell repeat the mark beside the developer role. The 48 vanes around the central opening echo the 48 blue-field strokes of the signature at contact.

## The anatomy of an engineer

“Behind simplicity lies engineering.” introduces the sequence. The name remains the page heading. The six principles share one ordered list, read in the same order with or without motion.

| Principle | Physical detail | Caption |
| --- | --- | --- |
| 01 Curiosity | Outer shell | Question the obvious. |
| 02 Clarity | Iris | Understand before building. |
| 03 Architecture | Repeated rotor vanes | Give complexity structure. |
| 04 Engineering | Rotor hub | Turn intent into systems. |
| 05 Precision | Bridge rim | Refine what others overlook. |
| 06 Impact | Rear housing | Make the work matter. |

On screens at least 76em wide and 42em tall, the name draws in to make room for six aligned captions. The first leader starts around 15% progress. Pause near 55% to see the full set. Markers retire as their surfaces disappear during the approach. The introduction to Selected work closes the sequence with “Principles, put into practice.”

Compact screens use one indexed caption at a time below the object. The last caption stays after its marker recedes. Short viewports below 540px, static quality, reduced motion and script-free layouts present a reading list. The list has no live announcements.

Edit the words in [profile content](../content/profile.ts). Keep the order aligned with the six projected points in [the aperture controller](../lib/aperture.ts). Their local coordinates use the renderer’s radius, angle, shaft height and tilt. During layout measurement, the controller caches the artwork width and the six text endpoints. Each scroll pose applies the existing plate scale, pitch, separation, camera roll and distance to the points. The SVG and text sit outside the transformed group.

## Scroll score

| Progress | Composition |
| --- | --- |
| 0–12% | The assembled object rests next to the name. Both navigation and the Selected work link are available immediately. |
| 12–28% | The shell and rear housing lift away first. The name separates slightly across its two lines. |
| 28–55% | The bridge and iris separate from the rotor. Pulling the view back keeps the parts together in the frame. |
| 55–80% | The shaft tilts toward the viewer. The front rim grows faster than the rear housing, revealing the vanes through the aperture. |
| 80–100% | The mechanism settles into a smaller aligned form. A rule crosses the imprint as the work heading enters. |

These ranges overlap slightly. Every pose is a function of the current position. There is no elapsed-time camera state, wheel capture or autoplay.

On a wide layout, the cover holds for up to 106svh, capped at 75rem. The last part of the movement uses normal page travel. At 600px and below, and on portrait screens through 960px, only the object holds, for up to 36svh capped at 20rem. The shaft moves closer to vertical, with shorter travel and less magnification. Below 540px in height the layout releases both the cover hold and sticky navigation.

## Quality and cost

The homepage exposes its current mode as `data-quality` on the main element. No browser profile is stored or sent anywhere.

- **Enhanced** uses a wide layout with a fine pointer and available hardware hints suggesting extra capacity. It adds deeper parallax, multi-plane reveals on project photos and individually drawn signature strokes.
- **Balanced** is the default for touch, narrower screens and uncertain hardware. It keeps all five planes with reduced parallax, simpler photo reveals and one opacity change for the completed signature.
- **Still** honors reduced motion, exposed data-saving requests, missing essential layout features or a combination of very low core and memory hints. Navigation tracking remains active. Static media queries select a single preassembled WebP when supported. A data saver only exposed through JavaScript may be detected after the browser starts fetching plates.

[ScrollStory](../components/ScrollStory.tsx) batches geometry reads after layout changes, then applies poses through [the aperture controller](../lib/aperture.ts) and [scroll styles](../styles/scroll.css). Hidden documents cancel pending frames. The aperture stops updating outside its travel. The [clock](../components/Clock.tsx) schedules minute changes while visible.

[The offline renderer](../scripts/aperture.mjs) projects all surfaces at a common angle. [The asset script](../scripts/render-art.mjs) encodes the plates at 432, 720, 1120 and 1440 pixels wide, plus a square assembled fallback and the share graphic. A browser chooses a source per part. No artwork generation runs during the production build.

When changing the geometry, keep the part order and offsets in the generator, [hero](../components/Hero.tsx), [cover styles](../styles/cover.css) and aperture controller aligned. The source images are 4:3. CSS offsets along the shaft use image height, while the model uses width. Run `npm run art` once after changing the geometry and include the generated files with the change.

## Owner checks before release

These are goals and checks. No measurements or device results have been recorded.

- [ ] Run a production build and serve it locally with Node 22.x. Follow [the setup guide](../README.md#run-locally).
- [ ] Inspect 320, 360, 390 and 430px portrait widths, phone landscape, a portrait tablet and a landscape tablet. Test a 1366 × 768 laptop and an ultrawide display. Check the full name, all navigation links, the clock, artwork clearances, safe areas and touch targets. Expand and collapse the mobile browser bars.
- [ ] Scroll both ways, stop at each stage, rotate the screen mid-sequence and use Page Down, Home, End and Tab. Follow Selected work before scrolling. Open a case study, use Back and reload a direct section link. Check for a jump after fonts load.
- [ ] At 15%, 35%, 55% and 65% check the leaders against their surfaces, especially the two rotor details. Reverse through the same poses. Check name clearance at the wide-layout threshold, then rotate to a single caption and confirm all six phrases are readable. With reduced motion or a screen reader, confirm a single ordered list and no repeated announcements.
- [ ] Change reduced motion while on the page. Confirm that the art stays assembled, sticky holds disappear and all text stays readable. Try a data-saving browser, then disable scripting and check native links and content.
- [ ] Check all five case studies, full-size artwork, disclosures, research metrics, skills, contact and the resume. At 200% text zoom, look for clipped links, obscured focus and unintended horizontal page scrolling. The enlarged PDF should pan inside its own frame.
- [ ] In the network panel with a cold cache, compare requested hero variants on phone and desktop. Aim for 250–500 KB or less on mobile and 500 KB–1 MB or less on desktop. Check that PDF.js loads only on the resume route.
- [ ] On an older laptop or a constrained phone, record scrolling, pausing at the opening, reading a lower section and hiding the tab. Look for idle frames, long tasks, repeated layout reads or unnecessary repaints. Compare balanced and enhanced behavior on suitable devices.
- [ ] Evaluate LCP, INP and CLS on the deployed site with representative interactions. Target LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. Use field data when available and keep lab results separate.
