# Sprint — Background-aware navigation and film border

- **Status** Planned
- **Branch** `codex/element-variations`

## Navigation color effect

Use the background under the fixed navigation to choose its palette. Apply the color mapping to the tab backgrounds and labels together so the active tab remains distinct.

- **White or cream section** — Map white to black and black to white. The pill becomes black with white labels. The active tab becomes white with black text.
- **Dark green hero** — Map white to light yellow (`#D7DA80`) and black to the hero’s dark green (`#10160B`). The pill becomes light yellow with dark green labels. The active tab becomes dark green with light yellow text.
- Switch palettes when the center of the navigation crosses the hero boundary. Keep the current section indicator and keyboard focus readable in both palettes. Check initial loads, anchor jumps, and scrolling in both directions.

## Film border

- Add a continuous light-green border around the outside of the filmstrip, along its full visible width. Follow the strip’s outer edges as it curves and include the exposed cut end during the entrance. Keep the project frames and sprocket holes clear.
- Use the requested **5 mm** border thickness, about 19 CSS pixels. Treat the exact shade of light green as a local preview decision because a border swatch was not supplied.
- Carry the border through the entrance, lowering and shrinking, and steady motion. Give the manually browsable fallback the same border treatment.

## Acceptance checks

- [ ] The navigation uses the green palette over the hero and the inverted black-and-white palette over white or cream. The active tab, hover, and focus states are legible in both.
- [ ] The palette switches correctly when scrolling in either direction and after jumping to a section link.
- [ ] The 5 mm light-green border follows the full outer edge of the film as it enters and settles. It stays clear of frames, sprocket holes, and the name reveal.
- [ ] The film is still draggable, links still open their case studies, and the border adds no horizontal page overflow at desktop or mobile sizes.
- [ ] Verify the local preview at 390 × 844 and 1440 × 900, including reduced motion. Run `npm run build` and `git diff --check`.
