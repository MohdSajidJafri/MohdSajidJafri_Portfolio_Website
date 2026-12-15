# The folded S
One ultramarine pleated band turns through space to draw Sajid’s initial. Its ribs act like individual inputs assembled into one form. Carry the ribs into project illustrations, the research comparison and a compressed printer’s mark at contact. The work reads like a collection of engineering plates on cool pale paper. Preserve strong negative space, expressive black grotesk lettering, restrained linework, controlled motion and human copy.

## Rhythm
The opening spread balances the full name against the interactive S. Keep the first two names on one line and the surname with its blue stop on the second. The black MSJ wordmark links home. A single blue circular arrow introduces the work. The location and local clock share a baseline with professional profiles.

Lead selected work with the illustrated film sequence. Follow it with the supplied sunlit product mockups, WatchSync on the right, Hostel Connect on the left, Writify on the right and FinSight AI on the left. Reserve seven columns for each product image. Keep the full 1672 × 941 frame and legible screens. Preserve the shared transition to a larger case-study image with an accessible original-size link. Keep mobile adaptation and demo data labels below the image. Let pale paper give way to the dark AMU spread. Return to paper for first-person writing, then the competition record and concise skills index. End on saturated blue with a wire drawing of the initial, a direct email link and profiles.

## Materials and type
- Paper #f6f6f3, ink #131416, supporting text #54575e, rules #cdcecd. Ultramarine #233feb marks actions, select numbers, the sculpture and closing field. Deeper #172dc0 supports hover states. Research uses #14171f with #b9becc supporting text. Focus is burnt orange on light and pale yellow on dark or blue.
- DM Sans variable, Latin standard file via Fontsource and next/font/local, optical sizing enabled. Use 450 for prose, 530–600 for display and labels. Tighten the name and closing line most. Keep body text around 17–21px, controlled by rem and viewport tokens. Dates and ratings use real text. Use currentColor stroked arrows, no icon font.
- Base tokens live in styles/base.css. Maximum 96rem, fluid 5.7vw gutters with safe-area allowance, twelve tracks and 3vw gaps. Main rhythm ranges from 5 to 10rem with smaller interior intervals. Preserve readable measures and baseline alignment. Use line breaks and typographic weight for structure. Reserve round shapes for contact and small controls. Keep illustrations unframed.

## Motion and access
180ms for states, 520ms for spatial cues with a fast start and soft landing. Short cover settle, subtle plate enlargement and shared illustration transitions in supporting browsers. User-controlled rotation settles with exponential damping. No idle orbit, scroll interception or loading gate. Respect reduced motion in both CSS and the viewer. Maintain the still behind the optional graphics layer and restore it on context loss.

Navigation stays exposed in two rows on small screens. Short landscape layouts release the sticky masthead. Stack text before the hero artwork, preserve touch scrolling, pair drag with controls and maintain the full article on mobile. On narrow widths let the comparison labels sit above their branches. Keep skip navigation, visible focus, meaningful text and native disclosure behavior. Interactive controls aim for 44px targets.

## Scroll choreography

### Experience
Keep ExcelR and AMU in the same dark editorial spread. Show development work in three short columns that stack on phones. The AMU diagram splits the corpus into two inputs, repeats both representations under each input and reunites the four paths at the classifier. Thin parallel strokes echo the folded S. Precision and Recall switch the question being explained. No performance values are implied.

### Home sequence
The same sheet changes form three times. Preserve the existing still compositions at the start and end of the journey.

1. **Cover.** As the name separates along its two baselines, the 48 WebGL leaves untwist and separate. The model recedes into the poster and the two words of the work heading move together. Manual rotation remains additive. The static image follows the same spatial movement without the shader.
2. **Selected work.** Give each spread a short independent hold when it fits below the masthead. The opening film frames fan out in edit order. Each photograph opens from the edge nearest its text behind two diagonal blue sheets. Remove the mask before the hold and leave room for the full composition to settle. Direction reverses with the grid. Preserve each image’s proportions, caption, shared case-study transition and entire link area. On stacked screens, reveal the image by mid-screen without holding the article.
3. **Contact.** Keep research and biography quiet. The leading edges return at the boundary of the blue field. The closing stroke splits into 48 drawn curves as the two words of the heading align. Let the original wire drawing stand at the bottom.

ScrollStory.tsx owns the normalized values. styles/scroll.css owns the poses, with lib/viewer.ts handling the three-dimensional fold. Keep the CSS defaults readable, avoid time-delayed changes to scroll values, and preserve the native reading order and reduced-motion layout.

## Asset rules
The generative source is lib/fold.mjs. Keep the 48 leaves, curved spine, slightly twisting stack and chamfer highlights. Update the matching glint in lib/viewer.ts and rerender the local WebP and sharing PNG if the geometry or lighting changes. The SVG art in Plate.tsx is conceptual. Use the same ink family for future diagrams. Supply real project images with intrinsic sizes and descriptive alt text. Keep methodology distinct from experimental outcomes.
