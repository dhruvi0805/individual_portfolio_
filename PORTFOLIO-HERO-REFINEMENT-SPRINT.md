# Sprint — Soften the portfolio entrance and refine the hero layout

**Status** Implemented locally

## Goal

Make the projector reveal feel gradual, then give Dhruvi Malusare’s name more room as the filmstrip settles lower in the hero. Align the navigation at the top right.

## Work items

1. **Slow and soften the lights-on reveal.** In `docs/.vitepress/theme/portfolio.css`, extend the aperture from 0.9s to about 1.8s. Keep the radial reveal centered and give it a wider, feathered edge. Fade a dark overlay separately so the center brightens gradually from dim charcoal to studio paper while the light spreads. The center should brighten over time, with no sudden jump to full brightness when the aperture starts or ends.
2. **Lower and slim the reel as the name appears.** Let the full-width filmstrip enter near the vertical center while the light is still rising. As the name rises, shift the reel’s center down about 24–32px on desktop and 12–20px on mobile, and ease the strip to roughly 85% of its opening height. Reduce the height of the film frame area and both sprocket bands proportionally. Move the caption and controls with the lower edge. Update `FilmReel.vue` and `film-reel.ts` as needed so the visible frame, hover target, click target, and centered caption stay in sync during the change.
3. **Increase the name size.** Use a fluid heading that grows from about 34px on narrow screens to 48px on desktop. Keep the name and subtitle centered. Leave enough space for the larger heading to rise cleanly and settle without overlapping the film.
4. **Right-align the navigation.** Move the monogram and pill links together to the top right. Retain approximately 32px right and 28px top insets on desktop, with roughly 16px insets on narrow screens. Preserve the existing nav order, active Projects styling, and keyboard focus indicators.
5. **Retune the choreography.** Use these as starting timings. Begin revealing the film at about 1.0s. At about 1.9s, raise the name and lower and slim the reel together over roughly 0.8s. Reveal the nav and project metadata at about 2.7s. With reduced motion, show the final layout immediately and keep the strip manually browsable.

## Acceptance criteria

- [ ] A fresh load shows a soft, expanding pool of light. The center starts dim and brightens visibly over time as the perimeter lifts more gradually.
- [ ] The reel is visible before the name appears. During the name reveal, it moves down slightly and becomes thinner in one continuous motion. The reel keeps scrolling and the metadata follows its lower edge.
- [ ] The larger name and subtitle are readable at 390 × 844 and 1440 × 900. The monogram and nav links sit together at the top right without wrapping or covering the heading.
- [ ] Hover, drag, keyboard activation, Pause / Play, and all three case-study links still work. Visible frames and click targets stay aligned after the reel settles and after resizing.
- [ ] Reduced motion shows the final composition immediately. The static fallback keeps all three case-study links available. The VitePress production build and `git diff --check` pass.

## Verification

Build and run the local preview. Check a fresh load at both viewport sizes and compare the center brightness early, midway, and at the end of the reveal. Confirm the reel’s settled height and vertical offset, test a click near a frame edge after resizing, and run the reduced-motion and static fallback checks. Keep all work local.

### Local verification results

- The production build and whitespace check passed. Static HTML contains all three linked project frames, with all three case-study pages present in the build.
- At 1440 x 900 the settled strip measured 306px and 32px below its original center. The heading measured 48px and the nav was 32px from the right edge of the content viewport.
- At 390 x 844 the strip went from 310px at its original center to about 264px with a 16px drop. The heading measured 34px and the nav sat 16px from the right edge. The opening preview showed a dim, feathered center and a dark perimeter.
- Enter paused the reel. A click near the right edge of the resized NeuroNet frame opened the correct case study. All three quick-link destinations loaded. A dedicated reduced-motion browser run remains unchecked.
