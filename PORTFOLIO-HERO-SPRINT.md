# Sprint proposal — Portfolio hero camera and project Polaroids

**Status** Draft

## Goal

Replace the CSS-drawn camera in the portfolio hero with the supplied camera model and turn the Polaroid collage into links to the three project case studies.

## Work items

1. **Replace the hero camera.** Use `camara (1).obj` as the source geometry. The 14.2 MB OBJ references `camara.mtl`, which was absent from the supplied files. Apply local materials to the model's named parts and check the silhouette and lens from the hero's viewing angle. Render an optimized transparent WebP from the model for the hero. This keeps the camera recognizable without downloading the OBJ or requiring WebGL on page load.
2. **Make one Polaroid per project.** Use the existing NeuroNet screenshot and the project-specific artwork already used in Selected work for Bench & Bolt and Funny Money. Add visible project captions and make each entire card a native link to its case study. Arrange the collage so every link has an exposed, tappable area at desktop and mobile widths.
3. **Add the interaction.** Keep the cards tilted at rest. On hover, bring the active card above the collage, straighten it to zero rotation, and enlarge it. Restore the resting size and angle when the pointer leaves. Give keyboard focus the same treatment and a visible outline. Use an immediate state change for visitors who prefer reduced motion. A single tap follows the link on touch devices.
4. **Verify the portfolio build and interaction.** Run `npm run build`. In a browser, check the camera and card layout at desktop and mobile widths. Test hover and pointer exit, keyboard focus and Enter, reduced motion, and direct taps. Open each case study from the hero and verify the links also resolve under the GitHub Pages base path.

## Acceptance criteria

- [ ] The hero shows the camera rendered from the supplied OBJ, with transparency around it and no clipping at desktop or mobile widths.
- [ ] All three cards show project-specific visuals and readable captions. [NeuroNet](docs/case-studies/neuronet.md), [Bench & Bolt](docs/case-studies/bench-and-bolt.md), and [Funny Money](docs/case-studies/funny-money.md) each open their own case study from the hero.
- [ ] Each card enlarges, straightens, and appears above overlapping artwork while hovered or keyboard-focused. It returns to its resting pose when neither state applies.
- [ ] Every card can be activated with a click, one tap, or Enter after keyboard focus. The focus indicator is visible, and reduced motion removes the animated transition.
- [ ] The production build passes and all three links work with the configured site base path.
