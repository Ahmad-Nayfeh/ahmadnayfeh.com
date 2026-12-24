# Status

Updated 2026-12-24. The hand-over between sessions. Rewrite it, do not append. History is in git.

- **Live:** `main` is what is published. `content/whats-new.ts` holds the last change visitors were told about.
- **Health:** `watch.yml` looks at the live site every day (pages, downloads, certificate, domain, every page in a browser).
- **Known defects:** none.
- **Never tested:** a real phone, Safari, a real screen-reader user, saving from `/admin/` with the real key.
- **Behind by a major version, left on purpose:** Next.js 15, Tailwind 3. Move when there is a reason; both work and are maintained.
- **Known advisory:** one low, in `katex`, which runs only while the site is built.

## At the start of a round

1. `git pull`, then `pnpm audit --prod --audit-level high`.
2. Lessons from other projects, and the wider check (`AGENTS.md`, "Lessons", "Design system").
3. A newer release of the design system: re-sync (`AGENTS.md`, "Design system") and update `standards.json`.
4. `gh api repos/Ahmad-Nayfeh/ahmadnayfeh.com/actions/runs` for a failed run.
