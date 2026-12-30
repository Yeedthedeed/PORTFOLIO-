# ETHEREALISM — sync bundle

Latest verified source for the portfolio. **Live at https://etherealism.deed.page/**
(published 30 Dec 2026 from this source). GitHub sync is the only step that could
not be done from the originating sandbox (no GitHub token).

## Verified identity
- `dist/index.html` — the only production file, **2,485,270 bytes**
- SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`
- Deterministic: two consecutive builds are identical; documentation edits do not
  change the hash.
- `npx tsc --noEmit` clean · 7 viewports audited (0 overflow, 0 console errors).

## Delta versus GitHub (main @ c1f0e474)
49 files identical · **24 modified** · **2 added** (`src/components/ContactOrbit.tsx`,
`src/data/personalIdentity.ts`) · 0 missing.
Full list in `HANDOFF.md` §3.

## Apply to GitHub (token required; never commit it)
```bash
git clone https://github.com/Yeedthedeed/PORTFOLIO-.git && cd PORTFOLIO-
git checkout main && git pull            # never force-push over newer remote work
TARGET="salim-bakhouch-portfolio- code _handoff Latest version"
tar -xzf etherealism-sync-phase-00-01.tar.gz -C "$TARGET"
cd "$TARGET" && npm ci && npx tsc --noEmit && npm run build
sha256sum dist/index.html                # expected b68154aa…0b11b9418
git add -A && git commit -m "Handover: identity, orientation, image delivery, docs"
git push origin main
git ls-tree -r --name-only HEAD | head   # confirm remote contents
```

## Publish / update the live site
The live slug is `etherealism` on deed.page. From this source:
```bash
npx tsc --noEmit && npm run build
./scripts/deploy.sh etherealism     # uses ~/.config/deed-page/token; or DEED_TOKEN=<token> ...
```
The canonical, `og:url` and JSON-LD in `index.html` already point at
https://etherealism.deed.page/. Expected build SHA-256:
`b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb` (2,485,270 bytes).
Do not create another slug. `etherealism-final.deed.page` is an older build and
was left untouched.

## Contents
`src/` (75 files) · `index.html` · `docs/` (10 documents + `evidence/` with 26
screenshots) · `README.md` · `HANDOFF.md` · `CONTINUATION.md` · config files
(`package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`).
No `node_modules`, no `dist`, no QA scratch.
