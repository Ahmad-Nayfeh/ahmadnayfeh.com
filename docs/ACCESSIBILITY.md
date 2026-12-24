# Accessibility

The aim is WCAG 2.2, level AA. For the sessions that work here; nothing of this is shown on the site.

## How it is tested

- Every page, light and dark, every day on the live site: `scripts/check-pages.mjs` (axe, gaps between buttons, start edges, picture descriptions).
- 2026-12-24: every page with the text at 200% and at 320 wide; the menu, the search and the theme buttons with the keyboard only; without scripts; with storage blocked; translated by the browser.

## Known limits

- No one who uses a screen reader every day has tested the site.
- The screen videos on the app pages have no sound and no spoken description. The text of the page covers the same features.
- Each app is a separate product with its own checks.
