# ahmadnayfeh.com: rules for agents

Ahmad Nayfeh's public site: personal pages, app pages and downloads, projects and notebook, in English and Arabic. Next.js, exported to plain files, published to GitHub Pages by every push to `main`. This repository is **public**: put nothing private in it.

Read `INDEX.md` for the file you need, and `README.md` for how things work.

- **From an app's repository:** touch only your own folder under `public/apps/<app>/`, and your app's page in `content/apps/details/<app>.ts` and `public/images/apps/<app>/` when its text or pictures change. `git pull --rebase` right before pushing to `main`.
- Several sessions push here. Always update from the remote first.
- Never delete or rename an address people may have: downloads, `latest.json`, `public/.well-known/assetlinks.json`, `/apps/marathon/join/`.
- Text: plain words, "-" instead of a long dash, both languages for every page (`*.ar.*`). Nothing sensitive about the owner's employer, no money figures.
- Steps only the owner can do go in `docs/NEEDS-AHMAD.md`, nowhere else, after checking you cannot do them yourself.
- After an update that visitors of the site will notice, rewrite `content/whats-new.ts` (new `version`, at most three plain lines, no technical words). Small fixes and app releases do not change it.
- **The design system is the standard** (`design-system/docs/`, owner's rule of 2026-12-23). Never invent a size, spacing, colour, style or movement here. What it lacks goes in `docs/DS-REQUESTS.md`, and meanwhile the closest existing token or component is used.
- Improvements are general: features, quality, speed and reliability, not only looks.
- Update `INDEX.md` in the same commit as any file you add, move or delete outside `public/apps/`.

## Design system

This site follows the shared design system (Sakina). Its tokens are in `app/ds/`, its version in `design-system/DS_VERSION`. Its rules are in the private repository `Ahmad-Nayfeh/design-system` (`docs/RULES.md`, `docs/COMPONENTS.md`); a short form is in `README.md`, section "Design".

- Colours, sizes, radii, type and motion come from tokens. No raw values in code.
- The theme entry file is `app/globals.css` (with `tailwind.config.ts`). Only these name fonts or map tokens.
- Never edit a vendored file (everything in `design-system/CHECKSUMS.sha256`). Change it in the design-system repository, then re-sync, then run `node scripts/ds-public.mjs`.
- Check: `node design-system/tools/ds-check.mjs`. The baseline is zero and stays zero.

## Before pushing a change to pages

```bash
pnpm lint && pnpm build && node design-system/tools/ds-check.mjs
```

Then look at the changed pages in light and dark, Arabic and English, at phone and desktop width.
