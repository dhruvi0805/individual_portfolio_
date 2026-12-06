# Sprint — Portfolio film reel and lights-on entrance

**Status** Implemented locally

## Goal

Open Dhruvi Malusare’s portfolio with a studio lights-on sequence, an oversized moving 35mm filmstrip, and direct access to all three project case studies.

## Implementation

1. **Build the full-bleed stage.** Update `docs/portfolio.md` and `docs/.vitepress/theme/portfolio.css`. Center the strip vertically in the opening viewport and let it run edge to edge without horizontal page overflow. Use warm studio paper `#F7F5F0`, deep charcoal `#111111`, and Inter. Set the desktop strip to 340–380px tall and scale it on small screens while keeping the centered frame legible. Position the nav 32px from the left and 28px from the top at desktop, with smaller insets as needed on mobile. Put the lowercase **d** monogram before the nav pill. Style **Projects** as the active dark pill, followed by **Résumé** and **Contact**.
2. **Match the film and project art.** Update `FilmReel.vue` and `film-reel.ts` in the VitePress theme. Keep the black film stock, white-appearing sprocket holes, and black frame dividers. Use the existing dark indigo NeuroNet screenshot, a solid `#F4B83F` Bench & Bolt frame, and a solid `#F2A6C0` Funny Money frame. Center bold black project names on the yellow and pink frames. Repeat the three projects in order and start with NeuroNet centered.
3. **Choreograph the entrance.** Use CSS keyframes for the aperture and the staged appearance of the existing Vue reel, name, nav, and metadata. Share one entrance timeline between the stage and reel so asset loading cannot restart the sequence. Remove or deactivate the opening mask once it finishes and keep it clear of interaction targets.
4. **Connect reel interactions and metadata.** Start right-to-left motion as the film appears. Pause or ease the drift on hover and gently lift the hovered frame. Preserve horizontal drag and touch swipe while allowing vertical page scroll. A click or tap opens the corresponding case study. Keep the caption tied to the frame nearest the viewport center, and fade in the caption and controls after the name settles. Show the three quick links and a persistent Pause reel / Play reel toggle. An explicit pause survives pointer exit, focus changes, and manual dragging.
5. **Protect access during and after the reveal.** Preserve native links, keyboard focus order, and visible focus indicators. If someone navigates by keyboard before the sequence ends, reveal the interface immediately so focus stays visible. Skip the timed sequence and automatic motion for reduced-motion users. Keep the complete hero and linked project frames available when WebGL or JavaScript is unavailable.

## Entrance timeline

- **0.0–0.9s** — Start at pitch black (`#0A0A0A`). Expand a circular aperture from the exact viewport center until warm paper fills the screen.
- **0.6–1.4s** — Reveal the full-width filmstrip at the vertical center while the aperture is still expanding. Start the continuous right-to-left loop. Keep the name, nav, and metadata out of view.
- **1.4–2.1s** — Mask the reveal at the top edge of the reel so **Dhruvi Malusare** appears to rise out from behind it. Set the name in bold at 24–28px and center the regular 20–24px subtitle immediately below it. Use the exact subtitle “UX researcher and product designer.”
- **2.1–2.6s** — Fade and slide in the top-left nav. Fade in the centered project title, discipline tags, and project links beneath the reel. The opening frame is NeuroNet with “interaction design · playable prototype.”

## Acceptance criteria

- [ ] A fresh load follows the four timed stages in order, with the film already moving before the name and nav appear.
- [ ] At desktop size the film is 340–380px tall and spans both viewport edges. At narrow widths the name, nav, project art, caption, and controls remain legible without horizontal page scrolling.
- [ ] Two full cycles repeat NeuroNet, Bench & Bolt, and Funny Money without a gap or visible reset. Hover lifts the correct frame and slows or pauses the reel. The caption names the centered project after dragging or swiping.
- [ ] Each film frame and its matching quick link open the correct case study. Keyboard users can reach the three links and toggle with visible focus. Paused drift stays paused after hovering, dragging, or moving focus away and resumes on Play reel.
- [ ] Reduced motion shows the finished hero immediately with a manually browsable reel. Disabling WebGL or JavaScript keeps all three project links usable.
- [ ] The VitePress production build passes and case-study links resolve under `/individual_portfolio_/`.

## Verification

Run `npm run build` and `npm run preview`. Check `/individual_portfolio_/portfolio.html` in Chromium at a desktop viewport around 1440×900 and a narrow viewport around 390×844. Record one fresh load to check the stage timings, watch two full loops, and test pointer, touch, and keyboard paths. Repeat with reduced motion enabled and with WebGL unavailable. Open all three case-study routes from the preview and record the tested viewport sizes and any remaining issues before closing the sprint.

### Local verification results

- The VitePress production build passed. The rendered HTML contains three fallback frame links and all three targets exist in the build.
- The in-app Chromium preview confirmed the scheduled animation durations and delays, a 360px edge-to-edge reel at 1440 × 900, and a usable narrow layout at approximately 470 × 656.
- Two complete autoplay cycles followed the expected project order. A desktop drag brought Bench & Bolt to the center and updated the caption while playback was paused. Enter resumed playback, and all three case-study pages loaded.
- Dedicated touch-device, reduced-motion, and WebGL-disabled browser runs are still unchecked.
