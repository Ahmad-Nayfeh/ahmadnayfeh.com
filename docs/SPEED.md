# Speed

What a visitor waits for, measured on the live site. Rules and limits: `STANDARDS`, `standards/24-user-journeys.md`, section 6. Measured in Chrome at 360 wide with the processor slowed four times, 1.6 Mbit/s and 150 ms delay: a mid-range phone on an ordinary mobile connection, not a real phone. Three runs, the slowest is written.

| Action | Limit | Measured | Date | Note |
|---|---|---|---|---|
| Open the site, first visit | 2 s | 1.07 s to the first text and to the largest part | 2026-12-25 | |
| Open a project page, some files already there | 1 s | 0.33 s | 2026-12-25 | |
| From a list to a page | 1 s | 0.4 to 0.7 s after the finger lifts; before: 0.8 to 0.9 s | 2026-12-25 | On a local copy with 150 ms per answer. The page is fetched while the finger is still down (`SiteShell.tsx`, D-021). Chrome only; other browsers wait as before |
| Menu opens | 100 ms | 37 ms | 2026-12-25 | |
| Search window opens | 100 ms | 38 ms | 2026-12-25 | |
| First search shows results | 1 s (network) | 0.25 s | 2026-12-25 | It fetches the list once |
| Each next search | 300 ms (local) | 22 ms | 2026-12-25 | |
| Light to dark | 100 ms | 161 ms until the new colours start to spread | 2026-12-25 | The pressed control answers at once; the rest is the browser taking its picture of the page for the circle. Kept: without it the whole page flashes |
| An experiment gives its first answer | 1 s | 0.18 s once its part of the page is in view | 2026-12-25 | |
| Save in the panel | looks done at once, confirmed in 1 s | not measured | | Needs the owner's key |
