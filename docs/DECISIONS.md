# Decisions

What a later session might otherwise undo. A record is not edited; a new one replaces it.

- **D-001 (2026-11): plain files on GitHub Pages.** Next.js exports the site; no server, no cost beyond the domain. So: no server code, no redirects or headers from us, and the admin page writes through the GitHub API.
- **D-002 (2026-11): downloads live under the same domain.** Each app publishes into `public/apps/<app>/`. These addresses are inside installed apps and must keep working.
- **D-003 (2026-11): two root layouts.** English at `/`, Arabic at `/ar/`, so each page has the right `lang` and `dir` without JavaScript.
- **D-004 (2026-12): the notebook has two kinds only,** technical articles and essays. No quotes, and nothing from the owner's private reading.
- **D-005 (2026-12): the shared design system is the only source of looks.** What it lacks is requested there, not made here.
- **D-006 (2026-12): text that cannot be read as MDX is shown as Markdown.** One bad character from the writing form must not stop the whole site.
- **D-007 (2026-12): a writing keeps its own direction on its own page; in cards and lists it starts at the page's edge** (`components/Words.tsx`).
- **D-008 (2026-12): visitor numbers, if any, are anonymous totals.** No cookies, no identity, no addresses.
- **D-009 (2026-12): each publish keeps the hashed files of the last seven days** (`scripts/keep-old-files.mjs`). Several apps publish here many times a day, and a page fetched before a publish would otherwise lose its design and buttons.
- **D-010 (2026-12-24): no "What's new" window and no accessibility statement on the site.** The owner asked what they were for; visitors have no use for them. Test results are in `docs/ACCESSIBILITY.md`. The page `/accessibility/` was online for less than a day.
- **D-011 (2026-12-24): an experiment runs on the project's own page, in the visitor's browser** (`components/demos/`). The Streamlit demos sleep and take about a minute to wake; most visitors leave before that. The link to the full app stays. A picture the visitor chooses never leaves the device.
- **D-012 (2026-12-24): app pages describe the build people can download now,** not the code that is not released. Munazara's page says "trial" because the published build has no server behind it; the texts change in the same commit as the full version.
- **D-013 (2026-12-24): the owner's key is not kept in the browser's storage.** Every app under this domain shares one storage, so a fault in any of them could have read the key and written to the site. It is asked for at each visit and the password manager fills it in. Do not bring back "remember on this device".
- **D-014 (2026-12-24): the panel has three sections of the shared ten (Home, Content, System) and no search.** It has seven screens, each two taps away; a search over seven names would only add a control. The log is the repository's history.
- **D-015 (2026-12-24): what is on the site and why.** Every menu item, footer link and page was asked what a visitor does with it. Kept: home, apps, projects, notebook, about, the CV, contact, search, language and theme; the privacy pages of Reading Marathon and Voxa, which people who install them need. Removed: the accessibility page and the "What's new" window. `/accessibility/` sends old links to the home page.
- **D-016 (2026-12-25): the scans run beside the publish and do not hold it back.** Whatever is pushed here is public at that moment, so stopping the publish would protect nothing; several apps also publish here many times a day, and the scan of the history takes over a minute. A finding fails `check.yml` and GitHub writes an e-mail.
- **D-017 (2026-12-25): Dependabot's proposals are applied by a session, not merged by themselves.** The first two passed every check and would each have broken the site: the new upload action leaves out `.well-known`, and a newer KaTeX style sheet does not fit the code that draws the formulas.
- **D-018 (2026-12-25): a page asks again for a script that is missing, under another spelling of its address, with a doubled slash** (`scripts/retry-files.mjs`). Together with D-009 this covers both sides of a publish: old pages find old files, and new pages that come too early do not stay dead for the ten minutes GitHub's servers remember a "not found".
- **D-019 (2026-12-25): the site claims nothing about users that is not known.** The home page says "apps for everyday use", and About names real users with Shadhra only. The same for every new text about an app.
