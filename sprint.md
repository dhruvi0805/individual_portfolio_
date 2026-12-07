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
