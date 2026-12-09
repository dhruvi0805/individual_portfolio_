# Sprint — Cinematic homepage polish

**Status** Implemented locally

## Work items

1. Remove the three project text links beneath the hero information. Keep the filmstrip, side chevrons, and **Try it out** button available.
2. Move the reel slightly lower within the hero after the entrance. Move the project information down as well, keeping it above the reel with a clear gap between them.
3. Use the existing light yellow-green hero accent for the **Dhruvi Malusare** navigation wordmark. Keep its background transparent.
4. Set both side chevrons to 80% opacity at rest. Keep keyboard focus clearly visible.
5. Remove the background video's soft-focus blur and the blur during project changes. Keep the brightness treatment, black vignette, and video fades.

## Acceptance criteria

- The revealed hero has no row of three project links. The centered frame still determines the information and **Try it out** destination.
- The information and reel both sit lower than in the current preview, with the information above the reel and the controls clear of the filmstrip at desktop and mobile widths.
- The wordmark uses the existing hero accent and has a transparent background. Both chevrons render at 80% opacity at rest.
- The video stays sharp during playback and project changes while retaining the vignette and fade transitions.

## Verification

The production build and whitespace check passed. Chromium verified the desktop hero and the 320 px reduced-motion layout, including the direct **Try it out** destinations and keyboard access to case studies through the reel.
