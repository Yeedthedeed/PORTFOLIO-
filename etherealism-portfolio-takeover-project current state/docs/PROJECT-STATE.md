# PROJECT STATE — CURRENT TAKEOVER
**30 December 2026** · Repository `Yeedthedeed/PORTFOLIO-` · branch `main`  
**App root:** `etherealism-portfolio-takeover-project current state/`  
**Owner-supplied live reference:** https://etherealism.deed.page/

## Two-stage plan

- **Stage 1 / next AI:** re-obtain, run, inspect and document the exact current functioning website. This is baseline recovery only. Do not fix image delivery or change features.
- **Stage 2 / subsequent AI:** after owner acceptance of Stage 1, use the separate image repair prompt to diagnose and correct low-resolution display / slow original full-view loading.

## Current application

React 19 / TypeScript / Vite / Tailwind / Framer Motion / Lenis. Prior records describe one-file `dist/index.html`, one audio engine, one background system, motion tokens and the current archive/filmography features. The incoming agent must verify these against the current source rather than assume.

## Stage 1 required baseline

Record latest commit, working tree, package and environment versions, dependencies, source/config/manifests/media references, typecheck/build results, output file inventory/size/SHA-256, local runtime, live comparison, routes/pages/features/interactions, responsive screenshots, console/runtime/network observations and reproducible launch instructions.

Prior build record: one `dist/index.html`, 2,485,270 bytes, SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`. Historical only; reproduce.

## Deferred known issue

Owner reports low-resolution-looking images and slow opening of album/full-view originals. Cause is not established. Keep this issue open and untouched during Stage 1. Do not change `src/utils/media.ts`, image components, manifests, preview assets, original masters, CDN or host configuration to address it. See current-state addendum.

## Invariants

Original masters immutable. Preserve all manifests, IDs, URLs, ordering, album relationships, approved design, sphere/ribbon geometry, content and credits. No redesign, refactor, image optimisation, derivative generation or deployment during Stage 1. No deployment at Stage 2 without separate explicit approval.

**Date:** 30 December 2026  
**Repository:** `Yeedthedeed/PORTFOLIO-` · `main`  
**Current app folder/root:** `etherealism-portfolio-takeover-project current state/`  
**Owner-supplied working URL:** https://etherealism.deed.page/

## Source and project location

The current takeover snapshot, application source, configuration and documentation are in this folder. Original media masters remain in repository-root media folders. The older `salim-bakhouch-portfolio- code _handoff Latest version/` and previous-version folder are historical, not the starting point for new work.

## Current status

| Field | Value / status |
|---|---|
| Application | React 19 / TypeScript / Vite / Tailwind / Framer Motion / Lenis |
| Production output | One self-contained `dist/index.html` (prior build contract) |
| Recorded build | 2,485,270 bytes · SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb` — historical baseline; re-run |
| Typecheck/build | Prior handoff says clean/pass; re-run in actual checkout |
| Current live reference | https://etherealism.deed.page/ (owner supplied 30 Dec 2026) |
| Main unresolved issue | **P0: image quality and original full-view delivery; owner reports recurring symptoms; root cause not established** |
| Deployment | Prior project records document deed.page publication. No deployment in this handover update. |
| Original media | Immutable masters in repository-root media folders |

## Content inventory (prior documented counts)

81 photographs · 16 albums · 10 collections · 4 nested albums · 36 sphere entries · 122 film stills (29 / 50 / 43) · 203 baked previews. Reconcile against actual manifests if a content change is proposed.

## Existing image-delivery implementation

The source includes a shared resolver/scheduler in `src/utils/media.ts`, preview layers, priority tiers, request deduplication, predictive preloading, decode readiness, bounded caches, retries and parallel byte-range assembly for selected master requests.

These are source-level implementation facts only. The owner reports the image issue still occurs. Do not describe the pipeline as fixed or quality-verified until original identity, browser-delivered dimensions, visual fidelity, full-view behaviour and cache/request reuse have been tested.

## Approved direction and invariants

One deep-blue environment · silver/pearl type · restrained orange counterlight · Optical Aperture · 36-image sphere · three film ribbons. Preserve original media, manifests, IDs, URLs, order, album relationships, sphere/ribbon geometry, one audio engine, one background system, motion tokens and single-file build.

No derivatives, WebP/AVIF conversion, recompression, cropping, resizing, regeneration, duplicate masters, third-party image service or hosting changes without explicit owner approval.

## Immediate next action

Follow `docs/CURRENT-STATE-ADDENDUM-2026-12-30.md`: reproduce the reported defect, inspect actual browser requests/responses and compare selected delivered files to repository masters. Implement only after the root cause is evidenced. Update QA and changelog with exact results; do not deploy without owner approval.


**Snapshot:** 30 December 2026. **Authoritative source:** this workspace.
**GitHub:** `Yeedthedeed/PORTFOLIO-` · `main` @ `c1f0e4740b224cde2b9a638c9bbbb4ef39c8bde4` (behind this workspace).

| Field | Verified value |
|---|---|
| Typecheck | `npx tsc --noEmit` clean |
| Build | `npm run build` pass · `dist/` holds only `index.html` |
| Output | **2,485,270 bytes** · SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb` |
| Determinism | identical across consecutive builds; doc edits no longer alter the hash (`@source not` in `src/index.css`) |
| GitHub delta (src) | 73 remote files · 49 identical · 24 modified · 2 added (`ContactOrbit.tsx`, `personalIdentity.ts`) · 0 missing |
| Runtime dependencies | clsx 2.1.1 · framer-motion ^12.43.0 · lenis ^1.3.28 · react 19.2.6 · react-dom 19.2.6 · tailwind-merge 3.4.0 |
| Dev dependencies | vite 7.3.7 · typescript 5.9.3 · tailwindcss 4.1.17 · @tailwindcss/vite · @vitejs/plugin-react 5.1.1 · vite-plugin-singlefile 2.3.0 · playwright ^1.65.1 · sharp ^0.35.5 · @types/* |
| Content | 81 photographs · 16 albums · 10 collections · 4 nested · 36 sphere · 122 stills (29/50/43) · 203 previews |
| Masters in repo | 1.34 GB (81 photos, 122 stills, 4 posters) — untouched |
| Canonical / og:url / JSON-LD | https://etherealism.deed.page/ |
| **Live public URL** | **https://etherealism.deed.page/** — published 30 Dec 2026 (deed.page free plan, permanent, v1) |
| Other URLs | etherealism-final.deed.page = 27 Nov build (untouched) · Arena preview = older snapshot |
| Credentials in sandbox | deed.page update token at `~/.config/deed-page/token`; **no GitHub token** → cannot push |
| Evidence | `docs/evidence/` (26 screenshots); `exports/etherealism-sync-phase-00-01.tar.gz` |

## Approved direction in force
One blue world · silver/pearl type · one restrained orange counterlight · Optical
Aperture at z-index 0 with static grain inside it · Fraunces / Space Grotesk /
JetBrains Mono at authored sizes · 36-image golden-angle sphere · three stacked
ribbons on one blue field. No centre glow, cursor light, starfield, particle
field or second background system.

## What this snapshot added beyond the last public snapshot
Owner revision (title, About bio, experience→film links, “Latest projects” hero
note, “Let's shoot!”, app-logo orbit icons, marquee disciplines) · orientation and
device-view layer · album discoverability controls · GSAP removed · image delivery
scheduler + predictive preloading + instant previews + parallel range assembly ·
Tailwind doc-scan exclusion for deterministic builds · full handover docs.

## Deployment record (30 Dec 2026)
Live at **https://etherealism.deed.page/** (deed.page slug `etherealism`, v1, permanent,
free plan). Served 2,486,291 bytes = 2,485,270-byte build + 1,021-byte deed.page badge
(only difference). Update with `./scripts/deploy.sh etherealism` (token in
`~/.config/deed-page/token`). Verified in Chromium: canonical = self, 36 cards,
122 frames, 0 errors, viewers work.

## Next actions
`HANDOFF.md` §2: update the live site after any change; sync the bundle to GitHub
(owner token still required); claim the new site with the one-time claim link.
