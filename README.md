# ahmadnayfeh.com

Ahmad Nayfeh's site: the personal site, every app, the engineering projects and the notebook, in English and Arabic.

Hosted on GitHub Pages from this repository. Every push to `main` builds the site into plain files and publishes it (`.github/workflows/deploy.yml`).

## Addresses

| Address | What it is |
|---|---|
| `/` | Home |
| `/apps/` | All apps |
| `/apps/<app>/` | One page per app: what it does, screenshots, downloads, how it was built |
| `/apps/<app>/app/` | The running app, for apps that run in the browser |
| `/projects/`, `/projects/<name>/` | Engineering and research projects (no apps) |
| `/notebook/`, `/notebook/<title>/` | Everything written, in two groups: technical articles and essays |
| `/about/` | About, CV |
| `/ar/...` | The same pages in Arabic |

English is at the root and Arabic under `/ar/`. Pages are translated. Writings in the notebook are not: each stays in the language it was written in and carries a language label.

## Where things live

| Folder | Contents |
|---|---|
| `app/(en)/`, `app/(ar)/ar/` | The routes for each language. They are thin: each calls a view. |
| `components/views/` | One view per page type, used by both languages |
| `i18n/index.ts` | All interface wording in both languages |
| `content/apps/index.ts` | The list of apps (name, kind, one-line description, icon, picture) |
| `content/apps/details/<app>.ts` | The content of each app's page, in both languages |
| `content/projects/<name>.md` | A project write-up. `<name>.ar.md` beside it is the Arabic version. |
| `content/blog/<title>.mdx` | A notebook entry |
| `content/about/`, `content/home/` | About and home page content (`*.ar.*` are the Arabic versions) |
| `app/ds/`, `design-system/`, `ds.config.json`, `public/fonts/` | The design system's files, copied in by its sync tool. Never edited here |
| `public/apps/<app>/` | Files an app offers: APKs, update files, guides, and the running browser app under `app/` |
| `public/images/apps/` | App icons, pictures and screenshots used by the site pages |
| `public/.well-known/assetlinks.json` | Lets Android open Reading Marathon invite links in the app |

## Publishing an app

Each app has its own private repository and a publish script that copies its built files here:

- downloads and update files go to `public/apps/<app>/` (for example `public/apps/shasha/latest.json`);
- a browser app's built files go to `public/apps/<app>/app/`.

The script must update from the remote first (`git pull --rebase`), touch only its own folder, and push to `main`. Do not hand-edit built files with hashed names.

The text and pictures of an app's page are not built files. They are in `content/apps/details/<app>.ts` and `public/images/apps/<app>/`. The version and size on the download buttons are read from `public/apps/<app>/latest.json` when the site builds, so a release does not need to edit the page.

## Adding a new app

1. Add an entry to `content/apps/index.ts`.
2. Add `content/apps/details/<app>.ts` (shape: `content/apps/types.ts`) and register it in `content/apps/details/index.ts`.
3. Put the icon in `public/images/apps/icons/` and screenshots in `public/images/apps/<app>/`.
4. Put the downloads in `public/apps/<app>/`.

## Adding a notebook entry

Add `content/blog/<title>.mdx` with this at the top:

```yaml
---
title: "..."
date: "2026-11-20"
tags: ["..."]
excerpt: "..."
language: "ar"   # "en" or "ar": the language it is written in
kind: "essay"    # "article" (a technical article) or "essay" (one of the owner's own essays)
---
```

There are exactly two kinds. The notebook page shows them as two groups, "Technical articles" and "Essays", each with its own heading and count. A group with no entries is not shown, and the filter (All, Technical articles, Essays) appears once both kinds exist. The home page shows the latest entries of either kind, each with its kind on the card. Entries are never translated: each keeps its own language and direction.

An older third kind, `reading` (a passage from a book with a comment), was removed in November 2026: the site is for the owner's own writing, not for quotations. A file that still says `kind: "reading"` does not break the build. It is read as an essay (`lib/schemas.ts` for the site, `lib/notebook-file.ts` for the admin page), and its old `source` field is ignored.

The same can be done from a phone with the admin page `/admin/` (next section).

When a project is on the same subject, add the pair to `lib/pairs.ts`: each page then leads to the other.

## The admin page

`/admin/` is the owner's panel, built after part 22 of the shared standards. Its wording is Arabic. Nothing links to it, it is not in the sitemap, and it asks search engines to skip it. Without the owner's key it shows only a place to enter one.

**Who can change the site.** GitHub decides, at every single write: a request without a key that may write to this repository is refused by GitHub, whatever the page shows. The page only asks first, so as not to show a panel that cannot save. There is no email check, no password and no list of people in the code.

**How it works.** The site has no server. The page runs in the browser and changes files in this repository through GitHub's own API. Each save is a normal commit to `main`, so the site rebuilds and the change is public about two minutes later. The history of the repository is the log of the panel.

**The key.** A fine-grained GitHub token for this repository only, with Contents set to Read and write and an end date of at most a year (the steps are on the page itself). It lives in the memory of the open page and is asked for at each visit; the browser's password manager can fill it in. It is not kept in the browser's storage, because every app published under the same domain could read it there. A key that an older version kept there is offered once and then removed. It is sent only to `https://api.github.com`. The old addresses `/write/` and `/ar/write/` send the visitor to `/admin/`.

**What each screen writes.** The list of screens is `components/admin/map.ts`.

| Screen | What it does | File it writes |
|---|---|---|
| الرئيسية (Home) | What needs attention: a failed publish, a file that cannot be read, an unfinished piece | nothing |
| كتابة نص جديد (Write) | A new notebook entry, or one opened from the next screen | `content/blog/<date>-<name>.mdx` |
| نصوص الدفتر (Notebook entries) | Edit, hide or show, delete after a confirmation | the entry's file, or `hidden.posts` in `content/site-settings.json` |
| التطبيقات، المشاريع (Apps, Projects) | One switch each: on the site or not | `content/site-settings.json` |
| الصفحة الرئيسية للموقع (Front page) | Its sections, its apps and their order, how many projects and entries | `content/site-settings.json` |
| النشر، المفتاح (Publishing, Key) | How the last publish went; copy the key or close the panel | nothing |

Switches apply at once and offer to undo. They are saved together after about two seconds (`lib/settings-saver.ts`), as steps applied to the file as it is on GitHub at that moment, so a change from another device is not written over. The fields of the file are described at the top of `lib/settings.ts`.

An entry written by hand as MDX (with pictures, formulas or components) is opened in the editor as it is and saved as it is. Plain writing typed in the form is escaped so that characters such as `{` and `<` are not read as code.

**Hiding is not secrecy.** Hiding removes an item from the built site only. The file stays in this public repository and anyone can read it there, and so does its history after a delete. When an app is hidden, its page and row disappear and `scripts/prune-hidden.mjs` (run by `pnpm build` after `next build`) also removes its running browser app (`app/`), its media and its guides from the built site, so the direct address stops working too. It keeps `latest.json` and the files it points to, and Reading Marathon's invite and privacy pages, because an installed Android app still needs them.

**Where the code is.**

| File | Contents |
|---|---|
| `app/(en)/admin/page.tsx` | The page. It collects the list of apps and projects when the site is built. |
| `components/admin/` | The sign-in form (`AdminPanel.tsx`), the panel, loaded after it, and its screens |
| `lib/github.ts`, `lib/settings-saver.ts` | The GitHub calls; saving what is switched |
| `lib/notebook-file.ts` | How an entry becomes a file and is read back. Must stay compatible with `lib/content.ts` and `lib/schemas.ts`. The slug of an entry is the `slug` field of its header, or the file name without `.mdx` when it has none, the same rule as `lib/content.ts`. |
| `lib/settings-shape.ts` | The shape and validation of the settings file, shared by the build and the page |

**Testing it without touching GitHub.** Never test with a real key. This walks the whole panel against a stand-in for GitHub, on the published page or a local copy:

```bash
node scripts/check-admin.mjs http://localhost:8099
```

## Design

The site follows the owner's shared design system, **Sakina** (repository `Ahmad-Nayfeh/STANDARDS`, private). Adopted on 23 December 2026. In short: warm grey neutrals, one blue control per page, soft surfaces instead of lines and shadows, one display face for both scripts, and no decoration.

| Piece | Where |
|---|---|
| Colours, sizes, type styles, motion (never edited here) | `app/ds/` |
| The theme entry file: connects the tokens to the site, and holds the shared classes | `app/globals.css` |
| Tailwind names (`bg-ds-surface`, `text-ds-body`, `rounded-card`...) and the page title sizes | `tailwind.config.ts` |
| Fonts: Fustat (headings), IBM Plex Sans Arabic (everything else, in both languages), Noto Naskh Arabic (Arabic writings), IBM Plex Mono (code) | `public/fonts/`. Two are fetched early, chosen per language in `components/layout/SiteShell.tsx` |
| The check | `node design-system/tools/ds-check.mjs`, part of `pnpm check`, which runs before every publish |

**Shared classes:** `wrap` (page column), `title-lg`, `title`, `label`, `btn` with `btn-primary`, `btn-secondary`, `btn-text` or `btn-icon`, `card`, `card-link`, `row-link`, `chip`, `chip-filter`, `field`, `segments`, `link`, `link-quiet`, `media`, `app-icon`.

**Rules that matter most here.**

- One `btn-primary` per page: the main action. Everything else is secondary or text.
- The page is grey and cards are white (dark: near-black and grey). Never put a card on a card. Neutral buttons, chips and fields take their fill from `--ctl` and `--ctl-field`: white on the page, grey inside a `card` or `on-surface` area.
- Buttons are 40 high (48 to the finger) and as wide as their text. Nothing changes size when pressed.
- No borders, dividers, shadows, gradients or glow. Group with a `card` or with space. Never a card inside a card.
- Colours and sizes come from the tokens. The check fails on a raw colour or size.
- Layout changes only at 600, 840 and 1200 px (`sm`, `md`, `lg`).
- `start`/`end`, never `left`/`right`. Arrows that point sideways get `rtl:-scale-x-100`. A writing keeps its own direction, whatever the page's.
- Text sizes are the system's own styles only (page titles: `type.display`, 34). Cards have 16 inside and 12 between them. What the system does not define is listed in `docs/DS-REQUESTS.md`.
- Headings in the display face only at 18 px or larger; no letter-spacing on Arabic.
- App pages all use the site's look. The own-colour pages of Voxa, Tayyar and Munazara were removed with the adoption.

**Motion** (design system 1.3.1, all in `app/globals.css`, section "Motion", no library). A theme change is a circle that grows from the pressed control (`components/ThemeToggle.tsx`); a new page fades in and travels 16 px in the reading direction, and from the other side when going back; the menu and the search box rise and leave with a short fade; controls answer a press with colour. Only opacity, movement and a clip on a snapshot are animated. With "reduce motion" every movement is a short fade.

**Site icon.** The letter noon, from the design system (`app/icon.svg`; `scripts/og.mjs` makes `public/apple-touch-icon.png` from it, because the PNG files of the design system are broken). App icons come from each app.

**Theme.** System, light or dark, with system as the default (`components/ThemeToggle.tsx`). It is in the header, in the phone menu and at the end of every page.

**Updating the design system.** With a checkout of `Ahmad-Nayfeh/STANDARDS` in a folder named `design-system` beside this one:

```bash
node ../design-system/tools/ds-sync.mjs --app-root . && node scripts/ds-public.mjs
```

The second script matters: this repository is public, and the design system's guides describe private apps. It removes the guides and keeps the tokens, fonts and check. Read the rules in the private repository (`docs/RULES.md`, `docs/COMPONENTS.md`, `docs/adoption/website.md`).

**Site search.** The search button (or Ctrl K) looks through apps, projects and the notebook. `app/search/[locale]/route.ts` writes one small list per language when the site builds, so a new app or entry is found with no extra step and a hidden one is not. Other words people type for a page (synonyms, spellings) are in `content/search-words.ts`: add a line there with a new app or entry. `lib/search.ts` treats أ إ آ ا, ة ه and ى ي as the same letter.

**Pictures.** Save new ones as WebP, at most 1600 px wide; the site has no server that could shrink them. Give every new `<img>` its size with `lib/imageSize.ts`.

**Sharing cards.** `public/og/<locale>/<key>.jpg` are made by `scripts/og.mjs` from the built site. Every publish makes the ones whose title, sentence or screenshot changed, so none is shown old. Run it by hand only after adding an app, project or entry (the command is at the top of the script): until then the new page uses the home card.

**Punctuation.** Use "-" in all text, not a long dash.

Earlier looks and check rounds: `docs/design-history.md`.

## Working on the site

```bash
pnpm install
```

```bash
pnpm dev
```

```bash
pnpm build
```

`pnpm build` writes the finished site to `out/`.

## Notebook drafts (switched off)

`scripts/notebook/` holds a script that drafts an article from a recent paper and opens a pull request for review. Its scheduled workflow was removed in November 2026 because the drafts were not being reviewed. To bring it back, restore `.github/workflows/notebook-draft.yml` from the repository history and add the repository secret `GEMINI_API_KEY`. Rules for articles: `content/blog/STYLE.md`.
