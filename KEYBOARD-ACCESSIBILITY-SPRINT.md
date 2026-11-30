# Sprint proposal — Keyboard access for the IS 218 portfolio

**Status** Draft for review. Implementation begins after approval.

## Goal

Every visible, enabled site control can be reached using arrow keys and activated with Enter, including on narrow layouts. Arrow navigation is available immediately on each page without adding a visible label, toggle, or instructions. Keep ordinary Tab and Shift+Tab navigation and preserve the current Space-to-next-section behavior. Target the keyboard and focus requirements of WCAG 2.2 Level AA. The arrow-and-Enter path is a separate product requirement.

## Proposed keyboard behavior

- On page entry, leave focus at its normal starting point. The first directional keypress moves focus immediately to an eligible control. Down or Right starts at the first control and Up or Left starts at the last. Add no visible labels, toggle, or instructions for the arrow behavior. Keep the visible focus indicator and the existing accessible names of controls.
- Down and Right move to the next eligible control in reading order. Up and Left move to the previous one. Stop at the first and last eligible control. Keep the focused control visible, and exclude hidden, disabled, and collapsed controls. Moving focus never activates a control.
- Enter follows links and activates buttons once. Preserve Space scrolling to the next section in the same contexts where it does today, and keep existing Space behavior in focused native controls and editable fields. Preserve cursor movement and text selection in editable fields. Leave modified keys to the browser or assistive technology.
- When a search dialog or mobile navigation opens, use its established keyboard pattern. Verify an arrow-and-Enter path to all clickable actions, including a visible way to close the interface. Preserve text editing in the search field and use the widget’s own result navigation. Escape closes dismissible interfaces, and closing restores focus to the opener. Tab and Shift+Tab remain available for normal navigation, including within dialogs.
- Keep keyboard focus predictable after internal navigation, hash links, and Back/Forward. Verify that skip links move focus into main content, same-page links establish a useful starting point for subsequent navigation, and links to external projects retain their current destinations.

[W3C APG guidance on developing a keyboard interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)

## Work items

1. **Inventory the controls and record the baseline.** Walk Home, Portfolio plan, Employer research, Career comparison, Peer review, Creative Project plan, and Evidence and review. Create a per-route checklist of labels, actions, expected focus order, and desktop or mobile visibility. Include Home hero actions and feature links, VitePress header and sidebar links, local search, GitHub social and edit links, headings and document navigation where rendered, and inline links. On the standalone portfolio, include the skip link, logo, section links, “See my work,” project links, résumé, and contact links. Check what the browser renders, since some controls come from the VitePress theme.
2. **Fix baseline keyboard access.** Keep native links and buttons, correct any inaccessible click handlers or names, and align focus order with reading order. Make focus clearly visible on cards, text links, and controls. Verify that sticky headers and panels leave the focused control visible. Check the existing standalone skip link and any theme-provided skip link.
3. **Add immediate arrow navigation.** Add the shared behavior to both layouts and account for the VitePress site base path. Define how focus is handed to and returned from search and responsive navigation before wiring the page-level keys. Preserve mouse and touch behavior. Keep focus order free of positive tabindex values.
4. **Verify the interaction and record results.** Run the production build during implementation. Record manual keyboard results per route in Chromium and Firefox at desktop and narrow widths, including 200% zoom. Smoke-test with NVDA on Windows in a supported browser and record its announcements for the toggle, links, buttons, and dialog. Use an automated accessibility scan to supplement the manual checks.

## Acceptance criteria

- [ ] Every inventoried site action has a working Tab and Shift+Tab path and can be activated with the appropriate keys. Links and buttons use Enter. Existing native control behavior is preserved. A single keypress activates a control once. WCAG **2.1.1 Keyboard**.
- [ ] Starting with the first arrow keypress after page load, a tester can use arrow keys and Enter to reach and activate each visible, enabled clickable control on every route and in each relevant open state. Search results can be traversed after a query is present. Record the focus sequence and any skipped controls.
- [ ] Focus enters and exits menus, search, and overlays predictably with standard keys. Escape dismisses where applicable and restores focus. Dialog focus stays within the dialog while open and has a keyboard-operable exit. WCAG **2.1.2 No Keyboard Trap**.
- [ ] The skip link bypasses repeated navigation and puts the keyboard user in main content. Forward and reverse focus order make sense after same-page jumps, route changes, and responsive layout changes. WCAG **2.4.1 Bypass Blocks** and **2.4.3 Focus Order**.
- [ ] Every focused control has a visible indicator. At desktop and narrow widths and 200% zoom, sticky UI never entirely hides the focused control. WCAG **2.4.7 Focus Visible** and **2.4.11 Focus Not Obscured (Minimum)**.
- [ ] Arrow movement alone does not activate links, open panels, or change routes. Controls expose their accessible name, role, and relevant state, including any controls added for dialog dismissal. WCAG **3.2.1 On Focus** and **4.1.2 Name, Role, Value**.
- [ ] Verify that Space still scrolls to the next section wherever it did before the change. Test search caret movement, empty and populated search states, opening and closing mobile navigation, internal navigation and Back/Forward, and activation of external links. Record checks against the criteria above. Full-site WCAG 2.2 AA conformance requires a broader audit.

[W3C WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/)

## Decisions for review

- **External destinations.** The proposed sprint covers reaching and opening links such as NeuroNet, Google Drive, LinkedIn, and GitHub. If keyboard operation within NeuroNet is part of the goal, its separate project also needs an audit and implementation scope.
