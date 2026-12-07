# Sprint — AI product design and UX positioning

- **Status** Planned
- **Branch** `codex/element-variations`

## Positioning and navigation

- Lead with **AI Product Designer · UX** in the portfolio hero. Suggested supporting line: “I use UX research to understand how people work, then design and test AI-enabled products and workflows.”
- Align the portfolio intro and contact copy with that headline. Present systems design and operations analysis as capabilities that inform the work.
- Rename **Portfolio plan** to **Portfolio** on the VitePress homepage and in research navigation. Update the homepage description to point readers to the finished case studies. Verify the peer-review repository and issues links against the repository intended for submissions.
- Rewrite the DopaMenu teaser to show the AI design decisions upfront. Mention the preference-based shortlist, the receipt that explains the match, and the link to the underlying catalog record. Keep the archived hosted checks distinct from the expanded prototype shown in the screenshots.
- Keep DoorDash as the AI product design example, Palantir as the engineering benchmark, and Accenture as the AI-enabled operations example. Add an AI enablement analyst posting as a comparison, with a verification date and a short note on which skills it tests.

## Case study images

- Update the shared case study layout so screenshot-only links render as inline figures with a short caption explaining what each image shows. Apply this to NeuroNet, DopaMenu, and Bench & Bolt, including the Bench & Bolt earnings capture.
- Keep supporting screenshots inside the existing expandable evidence areas so the main story stays easy to scan. Supply meaningful alt text, reserve image space with dimensions, and lazy-load supporting screenshots. Keep demo, source, repository, and verification links as links.
- Use the same figures and captions in standalone case studies and in studies opened from the portfolio reel. Keep the existing filmstrip and case study layout.

## Acceptance checks

- [ ] The portfolio hero leads with AI product design and UX, and the intro, contact copy, and DopaMenu teaser support that positioning.
- [ ] Research navigation describes the finished portfolio accurately. Employer examples identify the kind of work and cite a checked source.
- [ ] Every supporting screenshot is visible as an image with a caption when its evidence section is opened. On desktop and mobile, the images stay legible and the text links remain usable.
- [ ] Check the standalone and inline studies, then run the production build and `git diff --check`.

---

# Sprint — Keep the reel interactive and update section colors

- **Status** Planned
- **Branch** `codex/element-variations`

## Reel interaction

Keep the full reel moving and interactive while a case study card is open. Restore autoplay after the brief centering motion, and keep drag and hit testing active as the reel lifts and enlarges. A click should select the project in the frame currently under the pointer. Keep the existing lift, zoom, card reveal, and scroll behavior.

When someone clicks another project, replace the open case study with the newly selected one. Keep one case study card visible at a time. Keep all projects selectable by keyboard and preserve the reduced-motion fallback.

## Section colors

Give **Selected work** and **Let’s talk** full-width dark-green backgrounds (`#10160B`). Use light green (`#A8BD78`) for headings, text, links, and accents. Keep project images and interactions intact. Check that links, hover states, and keyboard focus are easy to distinguish.

## Acceptance checks

- [ ] The reel continues moving after a card opens and remains draggable. Visible frames stay clickable throughout the selected state.
- [ ] Selecting a different project updates the card on the same page and preserves the existing zoom and reveal.
- [ ] Both sections use the dark-green and light-green palette on desktop and mobile.
- [ ] Verify the local preview and run the production build and `git diff --check`.

---

# Sprint — NeuroNet and DopaMenu case studies

- **Status** Planned
- **Branch** `codex/element-variations`
- **Delivery** Build both case studies locally and preview each standalone page and inline reel view.

## Shared layout

Use the current Bench & Bolt case study as the template for both pages. Reuse its navigation, oversized title, compact metadata, demo button, three-frame filmstrip, section spacing, alternating cream and dark-green backgrounds, light-green rules, expandable evidence links, and Back to reel control. Reuse its layout and styling across all three studies so future adjustments apply consistently. Keep each study’s screenshots and narrative specific to its project. Use the attached NeuroNet concept for visual context.

## NeuroNet

- Use the existing portfolio case study and the NeuroNet repo README and research notes for project facts. Take product images from the supplied `IS218_Game/portfolio-images` directory.
- Build the three frames from `brain-skills-map.png`, `pattern-recognition.png`, and `pattern-results.png`. Use `map-tutorial.png` as supporting evidence for onboarding.
- Explain the five-question Pattern Recognition prototype, immediate feedback, rule reveals, and progress. Show how the Brain Skills Map orients learners and distinguish the playable category from preview-only areas.
- Link to the playable GitHub Pages build. Distinguish browser-local progress in that build from the separate Flask variant with accounts and server-side scoring. Use sourced roles, dates, and findings.

## DopaMenu

- Use the supplied case study, README, and JSON check records. Lead with the activity vending machine for NJIT and the path from preferences to shortlist, selection, and source-backed receipt.
- Use `01-mood.png`, `05-stocked-machine.png`, and `07-activity-receipt.png` in the filmstrip. Feature the receipt in the design decision section. Link the time, budget, distance, activity details, source record, and mobile captures under supporting evidence.
- Do one concise walkthrough using the supplied **Make a tiny zine** example. Explain that time, budget, and distance filter the catalog, while the receipt explains the selected activity and cites its exact record.
- Summarize the archived hosted and peer-review checks as targeted checks. Distinguish the hosted question-answer demo and its small catalog from the expanded vending-machine implementation. Link the documented demo, repository, and evidence.

## Acceptance checks

- [ ] Both pages match Bench & Bolt’s component layout, typography, palette, and spacing on desktop and mobile.
- [ ] Each existing case-study route and hero reel selection shows the correct study. The inline view displays only the selected study, and Back to reel restores the full reel.
- [ ] Filmstrip and evidence images have readable captions, descriptive alt text, and usable full-size links. White and black in locally displayed assets follow the portfolio’s cream and dark-green treatment.
- [ ] Project claims match the supplied materials. Build the site and verify both views at 390 × 844 and 1440 × 900, including keyboard navigation.

---

# Sprint — Full reel, home link, and cream palette

- **Status** Planned
- **Branch** `codex/element-variations`

## Full reel and inline case study

Keep the continuous filmstrip visible after a project is selected, including the neighboring frames and sprocket holes. Center the clicked project within the strip and keep the existing lift and enlargement. Once the case study card appears beneath the reel, scroll down just enough to show its heading and the start of the content, while leaving the reel partly visible above. Only the selected project’s case study should be open. With reduced motion, reveal the same layout without animated scrolling.

## Home link

Make the DM monogram return to the portfolio homepage hero from the homepage, an open inline case study, or a standalone case study. When an inline case study is open, close it and restore the full reel before returning to the top. Keep the link keyboard-accessible and its destination clear.

## Palette

Replace white with portfolio cream (`#F7F5F0`) and black with portfolio dark green (`#10160B`) across the portfolio homepage, reel, and case studies. Check backgrounds, text, controls, borders, shadows, and locally displayed screenshot treatments. Preserve the existing green and yellow accents and verify contrast after the replacements.

## Acceptance checks

- [ ] Selecting a project keeps a full-width strip in view and scrolls just far enough to introduce the selected case study card on desktop and mobile.
- [ ] The DM monogram opens the unexpanded portfolio hero from both inline and standalone case study views.
- [ ] The portfolio surfaces and locally displayed imagery use cream and dark green wherever they previously used white and black.
- [ ] Keyboard focus, reduced-motion behavior, the local production build, and `git diff --check` pass.

---

# Sprint — Stacked reel and inline case study

- **Status** Planned
- **Branch** `codex/element-variations`
- **Scope** Portfolio hero and selected-project reveal

## Interaction

1. **Center the selection.** On click or keyboard activation, bring the selected project frame to the center by moving the film within the reel. Stop the reel’s idle drift once the selection is made. Remove the viewport pan and blur-to-black transition.
2. **Lift and enlarge the reel.** Move the reel upward as it grows from the selected frame’s center. Use subtle parallax: the frame artwork zooms slightly faster than the reel border while the case study card rises behind it. Keep the surrounding page and decorative elements stationary.
3. **Reveal one case study.** Show the selected project beneath the raised reel in a layered, stacked-card composition. Keep the selected image in the top card and place the case study title and content in the card below. Hide neighboring frames and render only the clicked project’s case study. Reuse existing content and keep the visitor on the portfolio page.
4. **Return to the reel.** Add a visible **Back to reel** control that collapses the case study, restores the full reel, and returns keyboard focus to the project that opened it.

## Acceptance checks

- [ ] Selecting a frame centers it inside the reel, then lifts and enlarges the reel. The viewport stays still and the screen stays clear.
- [ ] The selected project is the only project shown in the stacked view. Its case study appears below the artwork without leaving the portfolio.
- [ ] Returning to the reel allows another project to be selected. Each project shows its own content without leftover cards from the previous selection.
- [ ] The stack fits on mobile and desktop without horizontal scrolling. Keyboard users can open, read, and close the case study. Reduced motion shows the same states immediately.

---

# Sprint — Pan to Bench & Bolt

- **Status** Planned
- **Branch** `codex/element-variations`

When someone clicks Bench & Bolt in the moving hero reel, pan the view toward the selected frame. Keep the project image at its current size and attached to the reel throughout the pan.

As the pan finishes, blur the view and fade to black, then open the existing Bench & Bolt case study. Remove the camera flash. Keep the existing reel behavior, other project links, case study styling, and direct navigation for reduced motion and the static fallback.

**Done when** Clicking the frame produces a pan, a blur to black, and navigation in that order, with no frame enlargement or flash.

---

# Sprint — Reel camera transition and Bench & Bolt section palettes

- **Status** Planned
- **Branch** `codex/element-variations`
- **Delivery** Local implementation and preview.

## Hero reel to Bench & Bolt

1. On activation/clicking of the Bench & Bolt frame in the moving hero reel, freeze the reel at that instant so the selected frame stays under the pointer. Use the renderer’s projected frame bounds to anchor the zoom to the clicked frame, including when the frame is off center.
2. Push into the selected project image over about 350 ms. Let the frame expand toward the center of the viewport and keep the surrounding film out of the way.
3. Follow the zoom with one brief camera blink. Start with a soft, pale flash over roughly 100 ms, then close to dark green before opening the existing Bench & Bolt page. Use a single low-intensity exposure and avoid repeated flashing.
4. Preserve direct navigation for reduced motion, WebGL fallback, and native link actions such as opening a new tab. Keep the other projects’ links working. Make sure a drag does not start the transition and repeated clicks cannot queue multiple navigations.

## Bench & Bolt section palettes

- Keep the case study hero and filmstrip dark green. Use light green for headings and labels on dark sections, with body text selected for comfortable contrast.
- Alternate full-width section backgrounds below the filmstrip. Start with cream for **The problem**, dark green for **Design decision**, then cream for **Contribution and verification**. Use dark green headings and body text on cream, with light green accents on rules, image framing, or other small details.
- Reuse portfolio dark green `#10160B`. Use `#F7F5F0` as the cream starting point and `#A8BD78` as the light-green starting point. Keep light green as an accent on cream where it cannot carry readable text. Preserve the existing Bauhaus typography, evidence images, and retro reel detail.

## Acceptance checks

- [ ] Clicking Bench & Bolt in the moving reel produces one continuous sequence of frame-centered zoom, single blink, and navigation to the correct case study.
- [ ] The zoom works from visible left, center, and right positions at desktop and mobile widths. Drag and alternate project links still work.
- [ ] With reduced motion or the static fallback, Bench & Bolt opens directly. Returning to the portfolio leaves the reel usable.
- [ ] Dark green and cream alternate clearly at section boundaries. Headlines, body text, links, and focus indicators remain legible across both palettes.
- [ ] Verify the flow and case study at 390 × 844 and 1440 × 900 in local preview. Run `npm run build` and `git diff --check`.

---

# Bench & Bolt sprint — First case study in the new portfolio style

- **Status** Planned
- **Branch** `codex/element-variations`
- **Deliverable** Redesign the existing `docs/case-studies/bench-and-bolt.md` page and verify it in the local preview.

## Scope and sources

- Build Bench & Bolt first, at its existing route. Use the attached NeuroNet image as a visual reference for scale, film framing, and editorial pacing. Keep the story and visuals specific to bike repair.
- Use the supplied `index.html` as the source for the narrative, contribution, dates, and links. Use the supplied Bench & Bolts screenshots as product evidence. Preserve the portfolio’s existing route and title convention, and retain the app wordmark as shown in the screenshots.
- Use white `#FFFFFF`, black `#000000`, portfolio dark green `#10160B`, and portfolio light yellow `#D7DA80`. Adapt screenshots to this same palette with legible tonal treatments and selective recoloring. Inspect status chips, the orange app branding, and earnings charts for off-palette colors. Keep status readable by its label.

## Page structure

1. **Hero.** Use an oversized Bench & Bolt title and a short line about tracking bike repairs from rider intake through the shop queue and completed-job earnings. Follow with compact metadata for Dhruvi Malusare, the Nov–Dec 2026 course project, and the two-role prototype. Provide the project demo link from the HTML.
2. **Filmstrip.** Use a single band with three frames, drawn from `customer-intake.png`, `employee-dashboard-preview.png`, and `customer-complete.png`. The sequence should tell the story at a glance without autoplay. Provide readable captions and full-size access to the palette-adapted images.
3. **Problem and workflow.** Explain the simulated shop coordinator’s need for one repair queue and clear rider status. Show **Requested → In Progress → Complete** once. The rider can edit while Requested, staff start work and lock edits, and completed jobs feed earnings. Mention the running price total and six-digit tracking number where they matter.
4. **Design decisions.** Lead with the grouped employee detail as the main evidence image. Explain why repair information, photos, payment and status history were grouped for scanning. Use the earlier detail view and the grouped desktop/mobile captures for an optional comparison. Cover completion confirmation and the removal of the empty action area on completed jobs in a brief caption or note.
5. **Contribution and evidence.** Attribute inquiry rules, the employee dashboard and workflow, earnings, detail refinements, and verification to Dhruvi. Credit Anya and Shree for the team project. Keep implementation evidence and the source repository in a small closing set of links. Use the earnings capture if it helps explain the workflow. Label its figures as demo data and keep the prototype’s browser-local storage and simulated notifications clear.

## Visual direction

- Use bold Bauhaus typography, geometric alignment, open space, and restrained yellow accents. Build the page around the hero and one strong image per section. Put the remaining supporting captures behind clearly labeled links or an expandable gallery.
- Try one optional retro 3D detail, such as a shallow film reel or machined bike bolt in black and green with yellow highlights. Keep it static, small, and away from body copy and product screens.
- Stack the editorial layout on mobile. Make the film frames and image links usable with a keyboard, and give screenshots descriptive alt text.

## Acceptance criteria

- [ ] The existing Bench & Bolt link opens the redesigned case study. NeuroNet, DopaMenu, and the homepage remain unchanged.
- [ ] The page introduces the project quickly and tells the repair workflow in the correct order. Dates, roles, links, and prototype claims match the source HTML.
- [ ] All page visuals stay within black, white, green, and yellow. Screenshot labels and chart distinctions remain readable, and demo passwords and unnecessary contact details are cropped or masked.
- [ ] At 390 × 844 and 1440 × 900, the layout reads comfortably, exhibits no horizontal page overflow, and all image and project links work.
- [ ] Run `npm run build` and `git diff --check`. Verify the case study in the local preview.

---

# Hero sprint — Cut-head film entrance and name reveal

- **Status** Planned
- **Branch** `codex/element-variations`
- **Delivery** Local implementation and preview. Do not push.

## Goal

Open on a darker hero with one large film reel. Use the cut-head entrance from the supplied `film-reel.tsx` reference. When the entrance finishes, lower and shrink the reel as Dhruvi Malusare’s name rises from behind it.

## Sequence

1. **First paint.** Show a solid, near-black green hero. Keep the name, subtitle, project captions, and reel links visually out of the opening composition. The oversized reel is the sole focal element as it enters.
2. **Film entrance.** Remove the current `dm-film-enter` CSS animation that slides the entire band in as a block. Port the reference component’s WebGL entrance into the existing VitePress reel. Its cut leading edge arrives from the right, the individual frames follow the curved film path, and the strip flexes as it slows. The reference uses a 1.8-second cubic ease-out, clips the film at its leading edge with the shader, and feeds the pull velocity into the bend.
3. **Settle and reveal.** Trigger the second phase when the reel renderer reports that its entrance is complete. Start with a 600 ms transition. Lower the reel’s center by about 32 px on desktop and 16 px on mobile and reduce the strip height to about 85% of its opening size. Reveal the name from behind the upper edge as the reel drops. Keep the lower portion of the rising text masked until it clears the strip. Bring in the subtitle and project metadata as the layout settles.
4. **Resting state.** Continue the reel’s existing motion from its settled position. Keep the frames, sprocket bands, hit targets, and caption synchronized with the new reel size.

## Implementation notes

- Use the pasted React source as the motion reference. The right edge is still where the reference’s cut head enters. The animation being replaced is the full-band CSS slide currently on the branch.
- Make the changes in `docs/portfolio.md`, `docs/.vitepress/theme/portfolio.css`, `FilmReel.vue`, and `film-reel.ts`. Use the existing Vue and WebGL implementation.
- Start texture loading promptly and begin the rendered entrance once the opening frames are ready. Keep the opening state dark while the renderer prepares. Handle renderer failure or reduced motion by showing the settled hero and manually browsable project links immediately.
- Start with `#10160B` for the darker hero background and retain the supplied `#D7DA80` for text on green. The new green and the settle measurements are starting values for the local preview.
- Keep the name and reel within the viewport on narrow screens. Let keyboard focus skip the intro so links and focus indicators are reachable immediately.

## Acceptance criteria

- [ ] A fresh load starts on a darker green backdrop, with only the large reel featured during its entrance.
- [ ] The film enters as a cut-ended strip following the reference’s curve and bend. The current whole-band slide and radial loading reveal are absent.
- [ ] The name stays hidden through the reel entrance. When the entrance completes, the reel drops and shrinks while the name visibly rises from behind its upper edge.
- [ ] The name is fully readable after the reveal, and metadata appears with the settled layout.
- [ ] At 390 × 844 and 1440 × 900, the hero has no horizontal page scroll, clipped name, or settled overlap. Dragging and project links still work after the size change.
- [ ] Reduced motion and WebGL fallback expose the final layout and usable project links. Keyboard focus during the intro reveals its target immediately.
- [ ] Run `npm run build` and `git diff --check`. Verify a fresh load in the local portfolio preview at both viewport sizes.
