# DEPLOYMENT — LIVE SITE, STATE, PROCEDURE

## Live site (verified 30 December 2026)

| | |
|---|---|
| **Public URL** | **https://etherealism.deed.page/** |
| Host | deed.page (permanent site, slug `etherealism`, version `v1`, free plan) |
| Published | 30 December 2026 via the project script `scripts/deploy.sh` |
| Build | `dist/index.html` — 2,485,270 bytes · SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb` |
| Served | 2,486,291 bytes = build + the 1,021-byte deed.page hosting badge injected at serve time (the only difference; diff verified) |
| Metadata | title “ETHEREALISM — Salim Bakhouch · Filmmaker & Screenwriter”; canonical, `og:url` and JSON-LD = this URL |
| Verified | HTTP 200; Chromium at 1440×900, 390×844, 844×390: title, 36 cards, 122 frames, 0 overflow, 0 console errors, 0 failed requests; sphere viewer, archive, album stepping and still viewer all work |
| Update token | stored at `~/.config/deed-page/token` (outside the repo, mode 600). **Never commit it.** Without it the site cannot be updated; a lost token needs a recovery email or deed.page support. |
| Claim link | one-time link returned by the first deploy (`claim_url` in the deploy response). Only the owner has it; it sets up edit/recovery access and stats. |
| Badge | the free plan shows a small “Published with deed.page” badge bottom-right. Removing it is a paid option — an owner decision, not taken. |

### Other URLs (older, untouched)
| URL | Serves |
|---|---|
| https://etherealism-final.deed.page/ | 27 Nov review build. Its update token does not exist here, so it was not touched. |
| https://01a21e7f-b28e-7a14-aaef-c9eb810d445e.arena.site/ | Arena preview of an earlier snapshot. Not the reference any more. |

## Update the live site
```bash
cd <workspace>          # app root
npx tsc --noEmit && npm run build
./scripts/deploy.sh etherealism      # reads ~/.config/deed-page/token if DEED_TOKEN is unset
```
The script rebuilds, PUTs `dist/index.html` to `https://deed.page/v1/sites?slug=etherealism`
and prints the JSON result (`unchanged: true` when the bytes are identical).
API: `https://deed.page/openapi.json`. A body above ~4 MB needs deed.page's
large-upload manifest flow; the current build is ~2.49 MB.

## GitHub state — the one remaining blocked step
- `Yeedthedeed/PORTFOLIO-` · `main` @ `c1f0e4740b224cde2b9a638c9bbbb4ef39c8bde4` (25 Dec 2026) — older than this workspace.
- Delta: **73 remote files · 49 identical · 24 changed · 2 added · 0 missing** (list in HANDOFF §3).
- Push is blocked: no token / SSH in the sandbox; `git push --dry-run` →
  `fatal: could not read Username for 'https://github.com'`.
- Never force-push; pull first. Never commit tokens.

### Sync to GitHub (owner token required)
```bash
git clone https://github.com/Yeedthedeed/PORTFOLIO-.git && cd PORTFOLIO-
git checkout main && git pull
TARGET="salim-bakhouch-portfolio- code _handoff Latest version"
tar -xzf /path/to/exports/etherealism-sync-phase-00-01.tar.gz -C "$TARGET"
cd "$TARGET" && npm ci && npx tsc --noEmit && npm run build
sha256sum dist/index.html     # expected b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb
git add -A && git commit -m "Handover: identity, orientation, image delivery, docs"
git push origin main && git ls-tree -r --name-only HEAD | head
```
Do not create a new slug or domain again; the live slug is `etherealism`.
