# Hero sprint — Film entrance and color refresh

- **Status** Planned
- **Working branch** `codex/element-variations`
- **Delivery** Keep sprint work local. Do not push to `main`.

## Objective

Make the filmstrip the first moving element on the portfolio homepage. It enters from the right, settles, and starts scrolling. Then Dhruvi Malusare’s name pops into view. Use the supplied dark green and light yellow swatches throughout the hero.

## Work items

### 1. Remove the radial loading reveal

- Review the homepage intro rules in `docs/.vitepress/theme/portfolio.css` and the startup logic in `docs/.vitepress/theme/FilmReel.vue` and `docs/.vitepress/theme/film-reel.ts`.
- Remove the radial aperture, expanding light, and any intro overlay or delay that exists solely for that reveal. The green background should be visible on the first paint.
- Check for animation-end callbacks or timers tied to the radial reveal. Move any callbacks needed for reel startup to the film entrance so the hero can finish loading.

### 2. Bring the filmstrip in from the right

- Animate the strip as a single unit, starting fully beyond the right edge and ending at its existing resting position. Keep the frames and sprocket bands aligned throughout.
- Keep internal reel scrolling paused during the entrance. When the entrance finishes, start the existing reel movement from the displayed frame without resetting or jumping.
- Keep the entrance clipped within the hero so it cannot create a horizontal scrollbar. Verify that settled frames remain clickable and the existing reel controls still work.

### 3. Reveal the name after the entrance

- Keep the name and subtitle visually hidden during the film entrance while reserving their layout space. At the end of the entrance, start the reel and pop in the name block.
- Start with a 650 ms ease-out for the entrance and a 200 ms fade and scale from 0.96 to 1 for the name block. Treat these as tuning values. Use entrance completion to trigger the name so timing edits preserve the sequence.
- With reduced motion enabled, show the settled filmstrip and full name immediately. Keep the reel manually browsable. Preserve the linked project fallback when JavaScript is disabled.

### 4. Apply the supplied colors

- Set the hero background to **`#1C2512`**, sampled from the center of the dark green attachment.
- Set text directly on the green to **`#D7DA80`**, sampled from the center of the light yellow attachment. Check the name, subtitle, and any hero navigation, captions, or control labels that sit on green.
- Scope the palette to the hero. Check for inherited styles that reduce text contrast or make links and keyboard focus hard to see against the green.

## Acceptance criteria

- [ ] On a fresh load, the background is dark green immediately and there is no radial loading animation.
- [ ] The filmstrip enters visibly from the right, settles, and only then begins its continuous reel movement.
- [ ] The name stays hidden during the entrance and pops in as the settled reel begins moving. The name reveal causes no layout shift.
- [ ] Computed hero background and foreground colors match `#1C2512` and `#D7DA80` where text sits directly on green.
- [ ] At 390 × 844 and 1440 × 900, the intro creates no horizontal scrollbar and the name and reel do not overlap.
- [ ] With reduced motion enabled, the final hero is visible immediately and the reel is manually browsable. With JavaScript disabled, project links remain available.
- [ ] After the reel settles, test drag, Pause / Play, keyboard focus and activation, and each project link. Resize once and confirm the reel’s click targets still align with its frames.
- [ ] `npm run build` and `git diff --check` pass. Open the production preview with `npm run preview` and verify the load sequence at both viewport sizes.
