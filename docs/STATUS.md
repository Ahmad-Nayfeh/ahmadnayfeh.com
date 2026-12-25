# Status

Updated 2026-12-25. The hand-over between sessions. Rewrite it, do not append. History is in git.

- **Live:** `main` is what is published.
- **Health:** `watch.yml` looks at the live site every day (pages, downloads, certificate, domain, every page in a browser).
- **Known defects:** none.
- **Safari:** not tried itself. Its engine on Linux (WebKitGTK 2.52, `apt-get install webkit2gtk-driver xvfb`) was used on 2026-12-25: all 48 pages, the menu, the search, the four experiments and the web apps open and work. Videos could not be tried there (no codecs); their format (H.264 in MP4, index first) is one an iPhone plays.
- **Never tested:** a real phone, a real screen-reader user, saving from `/admin/` with the real key.
- **Behind by a major version, left on purpose:** Next.js 15, Tailwind 3. Move when there is a reason; both work and are maintained.
- **Known advisory:** one low, in `katex`, which runs only while the site is built.

## To change with an app's next release

- **Shasha:** the download is still 1.11.2; its code has own playlists, hiding a channel and more. Add them to `content/apps/details/shasha.ts` with that release.
- **Munazara:** when the version with accounts is published, remove "trial" from `content/apps/details/munazara.ts` (intro and facts).
- **Reading Marathon:** the published build is Arabic only and has no update notice; the newer code has both. Change `content/apps/details/marathon.ts` with that release.

## Looked at and left

- `std-check` fails UJ-01, UJ-09 and UJ-13: they ask for `docs/JOURNEYS.md` in another shape and a `docs/BASICS.md` that compares with similar apps. Neither would change anything for a visitor of a personal site.
- A page translated by the browser: every button on all 50 pages pressed with the text replaced, plus links and Back. No fault, so no global guard (voxa-014).
- The first button of every app and project page is in view on a 360 x 640 screen; on the English Aljazari page it is cut by 30 px there, and whole on anything taller.
- Speed on a slow phone (4G at 1.6 Mbps, processor four times slower), live: text after 1.1-1.5 s on eleven pages. Arabic pages can still jump once when the web font replaces the phone's own: buttons may wrap to another line. Loading the 500 weight early was measured and did not help.
- Keyboard alone (2026-12-25, nine pages, phone and desktop width): every control is reached, has a visible ring and is not hidden behind the header; the menu and the search close with Escape. Text at 200% and a phone on its side (all 48 pages): nothing cut or outside.
- `std-check` E-45: the four quiet catches are meant (sign-out help of the browser, the note about the last publish, the page without storage, a lost answer that is asked again).
- Titles, descriptions, sitemap, language pairs and structured data of all 48 listed pages: no fault. Three article titles are a little longer than a search result shows (70 to 72 letters); they are the owner's titles.
- The project lines in the CV and on the home page still hold after the corrections of the project pages.
- Live check, 2026-12-25, commit a96de2c, `ds-live-check` on the live Arabic home page, the notebook and a project page: design system 1.39.1, colours, fonts, spacing and dark theme follow the standard. Still reported: links inside sentences smaller than 48 (left as they are), the lines between table rows, and room kept for "..." in cut texts in the other language (nothing is cut; seen in the pictures).
- Next: `docs/FUNCTIONS.md` (UJ-16), this site beside the best personal sites of its kind.
- Solved on 2026-12-25: React error #418, which now and then built a whole page again (WebKit: 14 of 140 loads of the Arabic home page with slow scripts; Chrome: about 3 of 120). It took `<main>` for empty when the content was a moment late. The keyed `Fragment` in `SiteShell.tsx` keeps the two apart: 0 of 100 in WebKit, 0 of 180 in Chrome. Do not remove the key.
- Photographed at 1440 x 900 on one sheet (2026-12-25): six pages light, six dark, both languages; nothing out of line.

## At the start of a round

1. `git pull`, then `pnpm audit --prod --audit-level high`.
2. Lessons from other projects, and the wider check (`AGENTS.md`, "Lessons", "Design system").
3. A newer release of the design system: re-sync (`AGENTS.md`, "Design system") and update `standards.json`.
4. Walk `docs/JOURNEYS.md` when a page on the way has changed.
5. `gh api repos/Ahmad-Nayfeh/ahmadnayfeh.com/actions/runs` for a failed run.
