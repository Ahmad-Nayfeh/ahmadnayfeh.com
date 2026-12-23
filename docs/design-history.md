# Design history

What the site looked like before the design system (Sakina) was adopted on 23 December 2026, and what the
earlier check rounds found. Kept for the reasons behind decisions. The classes, colours and fonts named
here no longer exist; the current design is described in `README.md`, section "Design".

## The first look: "Two Scripts" (November 2026)

One blue (`#1B3BDB`), ink and white, large type in Bricolage Grotesque with the same word in Arabic in
Alexandria beside it, and a blue block at the top of every page.

## The improvement round (22 December 2026)

A full check of every page (58 pages, light and dark) found and fixed:

| Area | Before | Now |
|---|---|---|
| Direction | An English entry opened from the Arabic site was aligned to the right | Text inside writings uses `start`/`end`, so it follows the writing's own direction. Do not add `[dir="rtl"] .prose` rules again |
| Weight | The MRI project page loaded 24 MB, some entries 4 MB; all 16 font files were preloaded on every page | Pictures of projects and entries are WebP, at most 1600 px wide; the GIF is a video; English pages preload 2 fonts, Arabic pages 7 (`app/fonts.ts`, `app/fonts-en.ts`, `app/fonts-ar.ts`) |
| JavaScript | About and project pages sent a Markdown engine to the browser (about 330 KB) | `components/MarkdownRenderer.tsx` is a server component |
| Accessibility | 7 kinds of axe findings (contrast, tables the keyboard could not scroll) | None. `components/ProseTable.tsx` wraps tables; app accents are dark enough for text |
| Unknown address | A bare white page | A designed page in both languages. `scripts/finish-404.mjs` puts `/page-not-found/` in place of `out/404.html` |
| Search and sharing | No structured data; Arabic pages had no sharing picture | `lib/seo.ts` builds the metadata of every page; `components/JsonLd.tsx` adds schema.org data; each page has its own card |
| Projects list | Text only | Cover and measured result on each row |
| Code | 48 unused interface components and 40 unused packages from the first template | Removed |

New: `/feed.xml` (RSS of the notebook) and `public/apple-touch-icon.png`.

**Bug hunt, same day.** Every link, anchor, download, size and SHA-256 was checked, and the layout at 320 to 1440 px in both languages. Fixed: the language button on the 404 and admin pages led to missing pages; the articles sent readers to the retired repository for their code; the Shasha page promised in-app updates that 1.10.1 cannot get (it reads the retired hub); two Streamlit demos had stopped starting (the fix is merged in their repositories; each still needs one Reboot from the owner's Streamlit account); Eastern digits in one app text; pictures inside writings load when they come near. The notes about Shasha 1.10.1 stay useful as long as someone may still have it; they are in `content/apps/details/shasha.ts`.

**Second round, same day.** Links to a section of an article or app page landed in the wrong place, because pictures without a size pushed the text down while loading. `lib/imageSize.ts` now reads each picture's size at build time; use it on every new `<img>`. Closing the phone menu with Escape returns the focus to its button. Checked and fine: Arabic and English pages carry the same parts and numbers, no JavaScript, text at 200 %, landscape, print, themes, notebook filters, structured data, canonicals, redirects.

## The polish pass (November 2026)

The owner liked the colours but said the site felt "primitive" and "crowded", and that it had no motion. The pass kept the identity and changed these things:

| What | Before | Now | Why |
|---|---|---|---|
| Lists | Apps, projects and writings were all the same ruled rows, with four columns per row and a heavy rule between every row | Each kind of content has its own layout (below) | Sections are told apart at a glance, and each item has one reading order |
| Apps | Row with a small picture, hidden on phones | Cards in a grid (one column on phones, two on larger screens). The picture leads, then icon and name, one sentence, platform chips and "Details". Shadhra is a full-width feature card above the grid. An app without a picture shows its icon on a tile tinted with its own colours | The screenshots are the best material the apps have |
| Projects | Row with small tags | A numbered index: a large number, the field, the name, one or two lines. The arrow appears on hover | Projects have no pictures, so type carries them |
| Notebook | Row | Cards, in two groups: technical articles and essays. The newest article is a large card with its cover. Essay cards are more literary (serif title, longer summary) | The two kinds of writing are different things |
| Blue blocks | Flat blue, the same in both themes | Light theme: bright cobalt with a darker corner. Dark theme: deep navy with a cobalt glow. Both have a faint drafting grid, a little grain and a soft glow | Depth, and the theme switch is now visible on the first screen |
| Arabic text | Paragraphs, menus and buttons fell back to a system font (Arial or Tahoma) | IBM Plex Sans Arabic everywhere, Inter for Latin letters and digits | See "Fonts" below |
| Header | Plain bar after scrolling | Clear on the blue block, then a frosted bar with a border and a soft shadow. The current page is underlined | |
| Phone menu | Pushed the page down | A panel that drops over a dimmed page, with numbered links. Escape or a tap outside closes it | |
| Buttons, chips, links | Colour change only | Buttons lift on hover and press in; arrows move a little; underlines grow from the reading side | |
| Rules | Heavy ink rule between every row | Hairlines between rows; one strong rule where a list begins | Less noise |
| Depth | None | Three soft shadows (`--shadow-sm`, `--shadow-md`, `--shadow-lg`), tinted tiles behind pictures, rounded corners on pictures and code in writings | |
| Footer | Three short lists | Name in both scripts, email button, links with arrows, back-to-top | |
| Focus | Blue ring everywhere | Blue ring on white, white ring on the blue and ink blocks | It was invisible on blue |

Useful classes (all in `app/globals.css`): `brand-block`, `ink-block`, `btn` and its variants, `chip`, `chip-on-dark`, `app-card`, `note-card`, `index-row`, `rule-row`, `row-hover`, `arrow-dot`, `media-tile`, `shot`, `app-icon`, `panel`, `link-grow`, `press`, `nudge`, `nudge-x`.

Right-to-left: use logical properties (`ps-`, `pe-`, `start-`, `end-`, `border-s`). Arrows that point sideways get `rtl:-scale-x-100`. Movements that have a direction multiply by `var(--flip)`, which is `-1` on Arabic pages.

## Fonts

`<body>` has the Tailwind class `font-sans`, which resolves to the variable `--font-text`. That variable is set by language in `app/globals.css`: Inter for Latin text; IBM Plex Sans Arabic, then Inter, for anything inside `[lang="ar"]` or `[dir="rtl"]`. The Arabic face is limited to Arabic letters with `unicode-range` (`app/fonts.ts`), so Latin words and digits inside Arabic text are drawn by Inter. Headings use `font-display`: Bricolage Grotesque for Latin, Alexandria for Arabic. English islands inside Arabic pages (`lang="en"`) go back to Inter and Bricolage.

Before this, `font-sans` pointed straight at Inter, which has no Arabic letters, so the browser picked a system font for Arabic.

## Motion

Everything is CSS plus one small client component. No animation library is used.

| Motion | How |
|---|---|
| Scroll reveal | `components/Motion.tsx`, rendered once in `SiteShell`. See below. |
| Entrance of the blue block | CSS classes `enter` (fade and rise) and `enter-side` (the word in the other script slides in). The order is set with the variable `--enter` (0, 1, 2...), 80 ms apart. Used in `PageHeader` and `Hero`. |
| Hover and press | CSS only: `btn`, `press`, `app-card`, `note-card`, `row-hover`, `arrow-dot`, `nudge`, `link-grow`, zoom of pictures with class `zoom`. Hover effects are inside `@media (hover: hover)` so they do not stick on touch screens. |
| Header on scroll | `Navbar` adds `is-solid` after 24 px; `.site-header` has the transition. |
| Theme switch | `ThemeToggle` adds `theme-anim` to `<html>` for 420 ms, which cross-fades colours. The colours of the blue block are registered custom properties (`@property --bb-base` and others) so its gradient fades too. |
| In-page links | `scroll-behavior: smooth` with `scroll-padding-top: 88px`, so the target stops below the header. |
| Between pages | `@view-transition { navigation: auto; }`: a short cross-fade in browsers that support it. Others load the page as usual. |
| Ambient | The glow on the blue block drifts very slowly. Nothing else loops. |

**How scroll reveal works.** Elements are marked with the attribute `data-reveal`. When a page loads, `Motion.tsx` looks at every marked element. Those already on screen are left alone. Those below the fold get the class `reveal-wait` (invisible, 22 px lower). An `IntersectionObserver` watches them; when one comes into view it loses `reveal-wait` and gets `reveal-in` (the transition), which is removed again about 0.6 s later. Elements that come into view together are staggered by 70 ms each.

**The rules.**

- Nothing is hidden by CSS alone. The hidden state exists only as the class `reveal-wait`, and only the helper adds it. Without JavaScript every element is visible.
- With "reduce motion" switched on, the helper does nothing, the entrance classes and the page cross-fade are off, and the old global rule cuts any remaining animation to nothing.
- Only `opacity`, `transform` and `translate` are animated, so the layout never shifts.
- Nothing lasts longer than about 0.6 s.

**Adding reveal to a new component.** Put `data-reveal` on the element that should fade up:

```tsx
<li data-reveal className="...">...</li>
```

That is all. Do not add `opacity-0` or any hidden state yourself. For the opening block of a new page type, use `PageHeader`, or give the parts `className="enter"` and `style={{ "--enter": 2 } as CSSProperties}`.

**Checking it.** Build, serve `out/`, and with Playwright: scroll and count `.reveal-wait` (it must reach 0 at the end of the page); load with `reducedMotion: "reduce"` and with `javaScriptEnabled: false` and check that no marked element has opacity below 1; check `document.documentElement.scrollWidth <= innerWidth` at 390 px on every page type in both languages.

