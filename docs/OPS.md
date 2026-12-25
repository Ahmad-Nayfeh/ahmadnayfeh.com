# Operations

## Lifecycle
Active. Published by every push to `main` (`deploy.yml`: check, build, publish; about three minutes). To undo a change: `git revert` and push.

## Addresses
`https://ahmadnayfeh.com/` and everything in `/sitemap.xml`; `/apps/<app>/latest.json` and the downloads they name; `/.well-known/assetlinks.json`; `/feed.xml`; `/resume.pdf`.

## Monitors
`watch.yml`, daily: every address answers, downloads match their release files, the certificate has 14 days left and the domain 30, every page passes in a browser, the panel saves (against a stand-in), and the experiments give the projects' own numbers.

`check.yml`, after a push and every Monday: secrets in the history (`.gitleaks.toml` says what is allowed and why), packages with known faults, licences, unsafe code. Dependabot proposes updates once a week; a session reads the notes, looks at the pages and applies them (D-017).

## Alerts
| Alert | Who | First action |
|---|---|---|
| A failed run of `watch.yml` (e-mail from GitHub) | session | Read the failed step; it names the address and the fault |
| A failed run of `check.yml` | session | A secret: revoke it first, then remove it. A package: update it |
| The domain expires within 30 days | owner | Renew it at Cloudflare |

## Costs
The domain only (Cloudflare, yearly). GitHub Pages and Actions are free for a public repository.

## Secrets
None in this repository: publishing uses the token GitHub gives each run. The key of the admin page is made by the owner, reaches this repository only, and stays in the owner's browser. The apps publish here with a key called `SITE_REPO_TOKEN`, kept in their own repositories.
