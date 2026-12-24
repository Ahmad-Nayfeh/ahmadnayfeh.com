# Status

Updated 2026-12-24. The hand-over between sessions. Rewrite it, do not append. History is in git.

- **Live:** `main` is what is published.
- **Health:** `watch.yml` looks at the live site every day (pages, downloads, certificate, domain, every page in a browser).
- **Known defects:** none.
- **Never tested:** a real phone, Safari, a real screen-reader user, saving from `/admin/` with the real key.
- **Behind by a major version, left on purpose:** Next.js 15, Tailwind 3. Move when there is a reason; both work and are maintained.
- **Known advisory:** one low, in `katex`, which runs only while the site is built.

## To change with an app's next release

- **Munazara:** when the version with accounts is published, remove "trial" from `content/apps/details/munazara.ts` (intro and facts).
- **Reading Marathon:** the published build is Arabic only and has no update notice; the newer code has both. Change `content/apps/details/marathon.ts` with that release.

## At the start of a round

1. `git pull`, then `pnpm audit --prod --audit-level high`.
2. Lessons from other projects, and the wider check (`AGENTS.md`, "Lessons", "Design system").
3. A newer release of the design system: re-sync (`AGENTS.md`, "Design system") and update `standards.json`.
4. Walk `docs/JOURNEYS.md` when a page on the way has changed.
5. `gh api repos/Ahmad-Nayfeh/ahmadnayfeh.com/actions/runs` for a failed run.
