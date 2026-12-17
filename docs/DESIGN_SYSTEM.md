# The ultramarine aperture
An outer shell, iris, rotor, bridge and base share one optical axis. The three enamel slashes on the shell repeat the role mark. The 48 vanes reappear as 48 strokes of Sajid’s initial at contact. Preserve cool paper, strong negative space, expressive black grotesk lettering, restrained linework and controlled motion.

## Rhythm
The opening spread balances the full name against the assembled aperture. Keep the first two names on one line and the surname with its blue stop on the second when space permits. The black MSJ wordmark links home. A single blue circular arrow introduces the work. The location and local clock share a baseline with professional profiles.

Lead selected work with the illustrated film sequence. Follow it with the supplied sunlit product mockups, WatchSync on the right, Hostel Connect on the left, Writify on the right and FinSight AI on the left. Reserve seven columns for each product image. Keep the full 1672 × 941 frame and legible screens. Preserve the shared transition to a larger case-study image with an accessible original-size link. Keep mobile adaptation and demo data labels below the image. Let pale paper give way to the dark AMU spread. Return to paper for first-person writing, then the competition record and concise skills index. End on saturated blue with a wire drawing of the initial, a direct email link and profiles.

## Materials and type
- Paper #f6f6f3, ink #131416, supporting text #54575e, rules #cdcecd. Ultramarine #233feb marks actions, select numbers, the sculpture and closing field. Deeper #172dc0 supports hover states. Research uses #14171f with #b9becc supporting text. Focus is burnt orange on light and pale yellow on dark or blue.
- DM Sans variable, Latin standard file via Fontsource and next/font/local, optical sizing enabled. Use 450 for prose, 530–600 for display and labels. Tighten the name and closing line most. Keep body text around 17–21px, controlled by rem and viewport tokens. Dates and ratings use real text. Use currentColor stroked arrows, no icon font.
- Base tokens live in styles/base.css. Maximum 96rem, fluid 5.7vw gutters with safe-area allowance, twelve tracks and 3vw gaps. Main rhythm ranges from 5 to 10rem with smaller interior intervals. Preserve readable measures and baseline alignment. Use line breaks and typographic weight for structure. Reserve round shapes for contact and small controls. Keep illustrations unframed.

## Motion and access
180ms for states, 520ms for spatial cues with a fast start and soft landing. The aperture follows the current scroll position with no idle movement or interpolation after input stops. Keep shared illustration transitions optional. Respect reduced motion in CSS, picture selection and the scroll controller.

Navigation stays exposed in two rows on small screens. Short landscape layouts release the sticky masthead. Stack text before the hero artwork on phones and portrait tablets, preserve touch scrolling and maintain the full article. On narrow widths let the comparison labels sit above their branches. Keep skip navigation, visible focus, meaningful text and native disclosure behavior. Interactive controls aim for 44px targets.

## Scroll choreography

### Experience
Keep ExcelR and AMU in the same dark editorial spread. Each entry opens with an ultramarine mark, employer, optional location and dates above a larger role title. ExcelR’s three responsibilities use ruled columns on desktop, label-and-description rows on tablets and stacked text on phones.

The AMU illustration shows how a support vector classifier separates messages. Position relative to the blue plane shows the prediction. Filled points represent spam and hollow points represent other messages. Precision highlights flagged messages and rings false alarms. Recall highlights actual spam and rings missed messages. Keep the illustration label visible. The points are hypothetical. The actual corpus size and four input and representation combinations appear in Experimental setup.

As the figure enters the viewport, the messages separate at three depths. The plane opens between them and a sweep across the grid brings the selected errors into focus. The sequence reverses with native scrolling. ScrollStory measures the stationary figure and leaves the controls in place. Balanced mode moves six groups together. Static and reduced-motion layouts start with the complete illustration.

### Home sequence
The opening mechanism, film sequence and closing signature share a rhythm of individual parts coming together.

1. **Cover.** The outer shell lifts first. The inner plates follow, then the projected shaft shortens as the near rim grows. Keep the name clear as its two baselines separate. The [six engineering principles](APERTURE.md#the-anatomy-of-an-engineer) use screen-space type, fine blue leaders on wide displays and one caption at a time on smaller screens. Let the assembly recede as a blue rule travels toward the approaching work heading.
2. **Selected work.** Give each spread a short independent hold when it fits below the masthead. The opening film frames fan out in edit order. Each photograph opens from the edge nearest its text behind two diagonal blue sheets. Remove the mask before the hold and leave room for the full composition to settle. Direction reverses with the grid. Preserve each image’s proportions, caption, shared case-study transition and entire link area. On stacked screens, reveal the image by mid-screen without holding the article.
3. **Contact.** After the AMU comparison, let the biography stand still. The leading edges return at the boundary of the blue field. The closing stroke splits into 48 drawn curves as the two words of the heading align. Let the original wire drawing stand at the bottom.

ScrollStory.tsx owns the normalized values. lib/aperture.ts handles the five optical planes, and styles/scroll.css coordinates type, work and contact. Keep the CSS defaults readable, avoid time-delayed changes to scroll values, and preserve the native reading order and reduced-motion layout.

## Asset rules
The generative source is lib/fold.mjs. Keep the 48 leaves, curved spine, slightly twisting stack and chamfer highlights. Update the matching glint in lib/viewer.ts and rerender the local WebP and sharing PNG if the geometry or lighting changes. The SVG art in Plate.tsx is conceptual. Use the same ink family for future diagrams. Supply real project images with intrinsic sizes and descriptive alt text. Keep methodology distinct from experimental outcomes.
