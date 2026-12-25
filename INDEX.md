# Index

| Path | What it is |
|---|---|
| `AGENTS.md`, `CLAUDE.md` | Rules for agents; pointer to them |
| `README.md` | How the site works: addresses, publishing an app, the admin page, design |
| `docs/design-history.md` | The look before the design system, and the earlier check rounds |
| `docs/DS-REQUESTS.md` | What this site asks of the design system |
| `docs/NEEDS-AHMAD.md` | The one list of steps only the owner can do |
| `docs/STATUS.md`, `docs/DECISIONS.md`, `docs/OPS.md` | Where things stand; what not to undo; running the site |
| `standards.json`, `LICENSE` | The owner's engineering standards this site follows; all rights reserved |
| `docs/migration/` | The move to this domain (November 2026) and the owner's steps |
| `app/(en)/`, `app/(ar)/ar/` | Routes of each language (thin; each calls a view) |
| `app/globals.css` | Theme entry file and shared classes |
| `app/ds/` | Design tokens (vendored) |
| `app/search/[locale]/route.ts` | The lists the site search reads (`/search/en.json`, `/search/ar.json`) |
| `content/search-words.ts` | Other words people type for a page: synonyms and spellings, searched but never shown |
| `app/feed.xml/`, `app/sitemap.ts`, `app/robots.ts` | RSS, sitemap, robots |
| `components/views/` | One view per page type, used by both languages |
| `components/layout/` | Page frame, header, footer |
| `lib/early-press.ts`, `components/layout/EarlyPress.tsx` | A button pressed before the scripts have arrived is remembered and pressed again once they have |
| `components/home/`, `components/apps/`, `components/admin/` | Parts of the home page, app cards, the admin panel |
| `components/PageHeader.tsx`, `components/SectionTitle.tsx` | The opening of a page; the heading of a section |
| `components/ThemeToggle.tsx`, `components/SiteSearch.tsx` | System / light / dark; the search dialog |
| `tests/` | `pnpm test`: the writing form's files, the admin page's saves, the search, the settings file, the covers, no commands in Arabic texts. `pnpm check` runs them with every other check |
| `components/demos/BearingDemo.tsx`, `lib/cnn.ts` | The experiment on the page of the bearing project: the trained network in the browser, and noise to mislead it. `model.bin` (weights as int8, batch normalisation folded in) and `signals.bin` (one test window per class) are in `public/images/projects/ai-bearing-diagnosis/` |
| `components/demos/FrequencyDemo.tsx`, `lib/fft.ts` | The experiment on the page of the Frequency Decomposition Explorer: a picture taken apart by frequency, in the browser |
| `tests/tokens.test.ts` | Fails when a design token is used that does not exist |
| `types/` | The shapes of posts and projects |
| `lib/pairs.ts` | Which notebook entry and project are on the same subject; add a line with a new one |
| `lib/demos.ts` | Which projects have an experiment on their page: the sign in the list, the button and the search words follow from it |
| `components/demos/FiltersDemo.tsx`, `lib/filters.ts` | The experiment on the page of DIP-Lib: noise, a filter and the edges left, with the numbers of the Python library (`tests/filters-cases.json`, made by `notebook-code/project-checks/dip_filters.py`) |
| `components/demos/WindDemo.tsx`, `lib/wind.ts` | The experiment on the page of the wind project: forecasts made 1 to 24 hours before, on the real test hours (`notebook-code/project-checks/wind_forecasts.py` writes them) |
| `components/demos/picture.tsx` | What the two picture experiments share: reading, drawing, the visitor's own picture |
| `lib/fetch-file.ts` | The site's own data files (search, experiments), asked for again when a publish leaves one missing for a moment |
| `lib/covers.ts`, `public/images/projects/small/` | The 960 wide copy of each project cover, for phones and list rows |
| `scripts/check-admin.mjs` | The owner's panel in a real browser against a stand-in for GitHub: who is let in, every write, accessibility (daily) |
| `scripts/check-journeys.mjs` | The main tasks of `docs/JOURNEYS.md` walked by pressing: language, menu to a download, CV and mail, search, light and dark, a press before the scripts (daily) |
| `scripts/check-demos.mjs` | The experiments of the project pages used as a visitor does, in both languages, against the numbers of the projects (daily) |
| `lib/settings-saver.ts`, `components/admin/map.ts` | Saves the panel's switches, with undo; the list of its screens |
| `scripts/retry-files.mjs` | After the build: each page asks again for a script or style sheet the server does not have yet |
| `scripts/check-pages.mjs` | Every page in a real browser: accessibility, overflow, errors, pictures, links (daily on the live site, or on a local copy) |
| `.github/workflows/check.yml`, `.gitleaks.toml`, `.githooks/pre-commit`, `scripts/licence-check.mjs`, `.github/dependabot.yml` | Secrets, faulty packages, licences, unsafe code; weekly updates |
| `docs/DATA.md` | What is stored, where, and who can read it |
| `.github/workflows/watch.yml` | Daily look at the live site; GitHub e-mails the owner only when it fails |
| `scripts/check-releases.mjs` | Every download matches its `latest.json` (before each publish, and daily on the live site) |
| `components/admin/DateField.tsx`, `lib/calendar.ts` | The calendar of the writing form, in place of the browser's own |
| `components/MovedTo.tsx` | What an old address shows before it sends the visitor on (`/write/`, `/accessibility/`) |
| `components/admin/Preview.tsx`, `lib/picture.ts` | The writing form: the piece as the site will show it; a picture from the device (reduced, without its place and time), saved in `public/images/notebook/` |
| `components/Words.tsx` | A line in a language that may not be the page's: own order, the page's start edge |
| `components/CodeBlock.tsx` | Code in articles: a copy button; long code opens on request |
| `components/PhoneCode.tsx` | The QR code on app pages, wide screens only |
| `components/JsonLd.tsx`, `components/theme-provider.tsx` | Data for search engines; the theme |
| `components/TableOfContents.tsx`, `components/ContentsMenu.tsx`, `components/RelatedPosts.tsx` | Beside and below a notebook entry |
| `components/Zoom.tsx`, `components/ZoomLink.tsx` | Pictures that open large: app screens, projects, notebook |
| `components/Picture.tsx` | A picture in an article or project; a phone gets `<name>-phone.webp` when it lies beside it |
| `components/SearchField.tsx` | The search field (site search, notebook) |
| `components/ShareButton.tsx` | Share sheet on phones, copy link on computers |
| `components/BlogCard.tsx`, `components/BlogGrid.tsx`, `components/ProjectRow.tsx` | Notebook cards and filters; a project row |
| `components/MarkdownRenderer.tsx`, `components/MdxRenderer.tsx`, `components/ProseTable.tsx` | Text of projects and entries |
| `i18n/index.ts` | All interface wording, both languages |
| `config/site.ts` | Address, contact, links |
| `content/` | Everything written: apps, projects, notebook, about, home, `site-settings.json` (what is hidden) |
| `lib/` | Reading content, releases, picture sizes, SEO, search, GitHub calls of the admin page |
| `scripts/app-cards.py` | Makes the pictures of the app lists from the apps' own screenshots; run again when those change |
| `scripts/og.mjs`, `scripts/og.json` | Makes the sharing cards in `public/og/`; what each was made from |
| `scripts/prune-hidden.mjs`, `scripts/finish-404.mjs` | Run by `pnpm build` |
| `components/views/FailedView.tsx`, `app/(en)/error.tsx`, `app/(ar)/ar/error.tsx` | What a visitor sees when a page's script fails |
| `scripts/keep-old-files.mjs` | Run by the publish: also carries the styles and scripts of the last week's versions, for pages opened before it |
| `docs/JOURNEYS.md` | What visitors come to do, walked at phone size, with the result |
| `docs/SPEED.md` | What a visitor waits for, with limits and measured times |
| `docs/ACCESSIBILITY.md` | What was tested for accessibility, and the known limits (not shown on the site) |
| `scripts/ds-public.mjs` | Run after a design system sync; keeps private guides out of this repository |
| `scripts/notebook/` | Article drafts (switched off) |
| `ds.config.json`, `design-system/`, `public/fonts/` | Design system: configuration, check tool, fonts |
| `public/apps/<app>/` | Downloads, update files and running web apps, published by each app |
| `public/images/` | Pictures of the pages |
| `resume-src/`, `public/resume.pdf` | The CV and its source |
| `notebook-code/` | The scripts behind the articles; `project-checks/`: later checks of what the project pages claim; `phone-figures/`: the phone versions of the pictures in the three older articles of the wind project's forecasts and of the app screenshots (`screens.py`) |
| `.github/workflows/deploy.yml` | Check, build, publish |
