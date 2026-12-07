# Sprint — Polish the portfolio reel and navigation

**Status** Implemented locally

## Work items

1. **Lighten the hero background.** Set the revealed hero to warm cream (`#FDFCFA`) in `docs/.vitepress/theme/portfolio.css`. Scope the color to the hero and match its fallback sprocket holes to the surrounding paper. Preserve the existing backgrounds of all other sections and pages. Keep the gradual radial exposure and check text and control contrast against the new background.
2. **Add a subtle film roll shadow.** Add a soft, low-opacity shadow below the film silhouette in `FilmReel.vue`. Keep it light and diffuse across the full-width reel. Confirm that it follows the roll during the entrance and settling motion, keeps the sprocket holes clear, and looks consistent in the static fallback.
3. **Smooth reel motion and transitions.** Profile the WebGL reel in `film-reel.ts` during the opening, the lower-and-slim transition, steady autoplay, and manual dragging. Check frame timing, position wrapping, and resize handling. Preserve phase across resizes, ease velocity changes on hover and drag release, and keep the image and its click target synchronized. Verify that resuming after pause, returning to the tab, and resizing leave the visible project in the expected position.
4. **Fix the header and track the visible section.** Keep the logo top left and the nav top right while scrolling. Replace the permanent Projects styling with one dark active pill driven by the section in view. Use Projects for the hero, About Me, and Selected work until Résumé takes over. Use Contact when its section enters view, including when the page reaches the bottom. Use `aria-current="location"` on the active link. Ensure clicked anchors, direct hash links, and Back/Forward restore the correct pill and leave the destination heading clear of the fixed header.

## Acceptance criteria

- [ ] The revealed hero background is `#FDFCFA`. All other sections and pages retain their existing backgrounds. The film has a subtle shadow and clean sprocket holes in animated and static modes.
- [ ] Two full autoplay cycles show no visible jump at the loop boundary. The reel stays visually continuous during entrance, hover, dragging, release, pause and resume, and viewport resizing.
- [ ] The header stays fixed at desktop and mobile widths. Exactly one pill reflects the visible section when scrolling both ways, using nav links, opening a direct hash link, or reaching the page bottom.
- [ ] Keyboard focus stays visible, the current link exposes its state, and the fixed header clears anchor headings. Reduced-motion users can still browse the static reel and use the same nav and case-study links.
- [ ] The VitePress production build and `git diff --check` pass.

## Verification

Run `npm run build` and check the local portfolio at 1440 × 900 and 390 × 844. Record a fresh entrance and two complete reel cycles. Check the release from a drag, scroll the full page in both directions, and test direct links to Résumé and Contact. Repeat with reduced motion and with WebGL disabled.

### Local verification

The production build and whitespace check passed. The preview showed the cream hero against the original white portfolio background, the film shadow, and the fixed header. The active pill matched Projects, Résumé, and Contact when opening their section links directly. A full two-cycle visual review and dedicated reduced-motion and WebGL-disabled browser checks are still pending.
