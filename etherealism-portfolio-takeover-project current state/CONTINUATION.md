# CONTINUATION — next-agent brief (handover snapshot 30 Dec 2026)

You are taking over **ETHEREALISM — Salim Bakhouch Portfolio**. Read
`HANDOFF.md` first, then `docs/HANDOVER-STATUS.md`, `docs/PROJECT-STATE.md`,
`docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md`, `docs/QA-CHECKLIST.md`.

## Where things actually stand

- **Latest verified source is this workspace** (app root = workspace root).
  `npx tsc --noEmit` clean · `npm run build` pass · `dist/` = one `index.html` ·
  **2,485,270 bytes** · SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`
  (deterministic; docs no longer affect the hash).
- **GitHub is behind:** `Yeedthedeed/PORTFOLIO-` `main` @ `c1f0e474`, older build.
  Vs the remote app folder: **49 identical · 24 modified · 2 added · 0 missing**
  (list in HANDOFF §3; added = `ContactOrbit.tsx`, `personalIdentity.ts`).
- **Published and verified:** **https://etherealism.deed.page/** serves exactly
  this build (as served: build + 1,021-byte deed.page badge). Update it with
  `./scripts/deploy.sh etherealism` (token stored at `~/.config/deed-page/token`;
  never commit it). `etherealism-final.deed.page` and the Arena preview are older
  snapshots, untouched.
- **GitHub push is the only blocked step** (no token in the sandbox; `git push`
  fails with “could not read Username”). Do not claim a push without evidence.
- Sync bundle: `exports/etherealism-sync-phase-00-01.tar.gz` (+ `exports/README.md`).

## First actions

1. `npm install && npx tsc --noEmit && npm run build` — confirm one
   `dist/index.html` with the hash above.
2. Diff `src/` against GitHub as in HANDOFF §3 (a shallow sparse clone of the app
   folder is enough).
3. Only if the owner asks for sync/publish and supplies a token: apply the bundle
   into `salim-bakhouch-portfolio- code _handoff Latest version/`, build, commit,
   push to `main`, verify the remote tree; then republish Arena or deploy
   `dist/index.html` with `DEED_TOKEN`. Never force-push; pull first.

## Hard rules

Preserve the blue world / silver type / restrained orange counterlight, the
Optical Aperture, the 36-image sphere, three ribbons, 122 stills, 81 photographs,
16 albums, 10 collections, baked previews, the media resolver schema, the single
audio engine, the single motion token file and all manifests. Never alter,
re-encode or duplicate original media (no WebP/AVIF). About copy stays concise
and professional. Never fabricate credits, dates, links, emails or credentials.
Do not reintroduce rejected directions (see `docs/PHASE-07-IDENTITY.md`).

## Open owner inputs

FilmFreeway URL · GitHub profile decision · direct *Delusion of Negation*
screening link · press/representation contacts · confirm the Delusion and Birth
Permit credits as biography · confirm the WhatsApp number may be public ·
canonical domain choice (Arena URL today) · second-language edition · formal
approval of the identity copy.

## Not verified (do not claim)

Physical iOS/Android devices and real rotation · screen readers · CPU-throttled
interaction timing · audio audition. Safari/Firefox network hints fall back to
the default delivery budget.
