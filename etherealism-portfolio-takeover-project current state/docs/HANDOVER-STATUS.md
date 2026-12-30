# HANDOVER STATUS — TWO-STAGE TAKEOVER
**30 December 2026 · Current app root:** `etherealism-portfolio-takeover-project current state/`
**Owner-supplied current website:** https://etherealism.deed.page/

## Sequencing — supersedes older task-priority wording

1. **FIRST incoming AI: recover and verify the entire current functioning website.** No image fix, optimisation, redesign, refactor or deployment.
2. **Later AI, after owner accepts Stage 1:** receive separate image-quality/original-delivery repair prompt and work from the accepted baseline.

## Current status

| Area | Status |
|---|---|
| Repository | `Yeedthedeed/PORTFOLIO-`, `main` |
| App root | Current takeover folder |
| Live reference | https://etherealism.deed.page/ |
| Website | Final-stage stabilisation |
| First incoming task | Full baseline recovery and reproducibility |
| Known image issue | OPEN · DEFERRED until baseline accepted |
| Original media | Repository-root masters; immutable |
| Deployment | No changes without owner approval |

## Stage 1 deliverables

Exact commit and source state; dependency/environment inventory; install/typecheck/build logs; output count/size/hash; local running build; full feature/page/interaction review; responsive evidence; console/runtime/network observations; local-vs-live comparison; reproducible launch instructions; list of known issues and unverified behaviour; owner acceptance checkpoint.

## Deferred Stage 2 issue

Owner reports that some images appear low-resolution and album/full-view original loading is slow. Root cause is unknown. Do not touch the media resolver, image components, manifests, preview mappings, original files, CDN or host settings during Stage 1. The later repair agent must compare browser-delivered assets to exact repository masters and prove the root cause.

## Invariants

Preserve the visual identity, content, original media, manifests, IDs, order, album relationships, sphere/ribbon geometry, one audio engine, one background system and single-file build contract. Do not deploy.

**30 December 2026 · Current takeover folder:** `etherealism-portfolio-takeover-project current state/`
**Current owner-supplied working URL:** https://etherealism.deed.page/

## Current status at a glance

| Area | Status |
|---|---|
| Repository | `Yeedthedeed/PORTFOLIO-`, branch `main`; current snapshot is in the takeover folder |
| App root | This folder: `package.json`, `index.html`, `src/`, `vite.config.ts` |
| Original media | Masters remain in repository-root media folders; immutable |
| Website | Owner supplied https://etherealism.deed.page/ as current working portfolio |
| Design | Final-stage; preserve approved identity and existing architecture |
| Build baseline | Prior record: one `dist/index.html`, 2,485,270 bytes, SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`; re-run before relying |
| Previous QA | Historical Chromium tests and image A/B results are documented; not a substitute for reproducing the current incident |
| **Image quality / original delivery** | **OPEN · P0 · owner-reported · not fixed** |
| Deployment | Prior records document deed.page publication; do not deploy/change hosting without owner approval |

## P0 — unresolved image incident

Owner reports low-resolution-looking photographs in some views and long waits when opening originals in album/full-view. Cause not yet proven. Potential explanations include preview/derivative substitution, incorrect manifest mapping, transformed CDN response, stale cache, duplicate requests or slow original transfer.

Prior source contains a scheduler, priority tiers, baked previews, predictive preloading, decode readiness and byte-range assembly. Their presence does not prove correct original delivery.

**Next action:** reproduce with browser network inspection and compare delivered images against repository master files. Start with `src/utils/media.ts`, `AlbumOriginal.tsx`, `MediaImage.tsx`, sphere/archive/film viewers and the data manifests. See `docs/CURRENT-STATE-ADDENDUM-2026-12-30.md` for the full evidence protocol and acceptance criteria.

## Existing project inventory

81 photographs · 16 albums · 10 collections · 4 nested albums · 36 sphere entries · 122 film stills · 203 baked previews (counts from prior source/QA records; verify if changed). React 19 / TypeScript / Vite / Tailwind / Framer Motion / Lenis. One audio engine, one background system, one motion-token system, single-file build.

## Rules

- Preserve original media bytes and metadata; no crop/resize/recompression/conversion/regeneration/duplication.
- Never silently treat a baked preview as a successfully loaded original.
- Preserve manifests, IDs, order, album relationships, sphere/ribbon geometry and visual identity.
- Distinguish owner-reported, source-inspected, locally tested and production-verified claims.
- Update this file, handoff, QA and changelog whenever a verified project state changes.

**30 December 2026.** The single authoritative answer to “what exists, what is
verified, what is blocked”. Details: `HANDOFF.md`.

## 1 · EXISTS (latest source: this workspace)

| Area | State |
|---|---|
| Stack | React 19.2 · TS 5.9 · Vite 7.3 · Tailwind 4.1 · Framer Motion 12.43 · Lenis 1.3.28; `vite-plugin-singlefile`. 6 runtime deps, no additions since GSAP removal. |
| Pages / sections | Loader → Nav → Hero (MetaCard, HeroText, Portrait, Viewfinder) → Marquee → Photography → Filmography (3 films) → Featured project → ArchiveLinks → About → Contact → ChapterRail; portalled archives and viewers. |
| Content | 81 photographs · 16 albums · 10 collections · 4 nested · 36 sphere · 29/50/43 = 122 stills · 203 baked previews. All masters untouched. |
| Identity (Phase 07 + owner revision) | Owner CV in About (4 roles, 2 qualifications, 2 certificates), owner professional title, contact headline “Let's shoot!”, 4 verified destinations, Communication Orbit with 4 animated app-logo tiles. |
| Filmography | Shared ribbon engine; verified Zakia's Clock attribution; Delusion + Birth Permit keep site-recorded credits. |
| Background / lighting | Single Optical Aperture SVG, CSS scroll timeline, static grain inside it. |
| Audio | Single engine; low dust-grain cursor (no whistle); mute + volume persisted. |
| Motion | `motion.ts` tokens; synchronous surface swaps (`flushSync`); View Transitions retired. |
| Orientation | `data-layout` + `data-orientation`; rotation re-evaluated (resize / orientationchange / visualViewport / media query / screen.orientation); orientation CSS layer for rotated phones, tablets, safe areas, large displays. |
| Image delivery | One scheduler in `utils/media.ts`: dedupe, critical-exclusive → adjacent ≤2 → normal → speculative, adaptive budget, decode readiness, generation-scoped speculation, parallel range assembly for opened masters, instant baked preview in every viewer, retries. `<html data-predictive="off">` diagnoses. |
| Archive UX | Prev/Next album controls, “Album nn / 16” live indicator, active chip auto-scroll in the phone rail. |
| **Live site** | **https://etherealism.deed.page/** — published 30 Dec 2026 (deed.page, free plan, permanent, v1) |
| Metadata | Title “ETHEREALISM — Salim Bakhouch · Filmmaker & Screenwriter”; author, description, Twitter, JSON-LD; canonical + og:url + JSON-LD = https://etherealism.deed.page/. |

## 2 · VERIFIED (evidence in this workspace)

- `npx tsc --noEmit` clean; `npm run build` pass; `dist/` = one `index.html`.
- **2,485,270 bytes** · SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`; two consecutive builds identical; editing docs no longer changes the hash.
- 7 viewports (1920×1080, 1440×900, 1024×768, 768×1024, 390×844, 360×800, 844×390): 0 overflow, 0 console errors, 36 cards, 122 frames, hero fits viewport. Extra rotated sizes (820×1180, 1180×820, 375×667, 667×375, 568×320, 932×430, 915×412) audited in the orientation pass.
- Interactions: sphere → correct album + master; archive stepping; lightbox arrow nav; still viewer open/next/Escape with focus return; reduced motion static; mute persistence; off-screen pause.
- Delivery A/B (Chromium, CDP throttle): next film still 26.4 s → 1.7 s with prediction; sphere master 19.9 s → 10.4 s with exclusive critical scheduling; previews paint in 21–43 ms (film still) / 163 ms (archive).
- Manifests byte-identical to GitHub; **zero** derivative image files.

## 3 · DEPLOYED — and what is still blocked

| Goal | State | Evidence |
|---|---|---|
| **Publish** | **DONE 30 Dec 2026** | **https://etherealism.deed.page/** HTTP 200; served bytes = build + 1,021-byte deed badge; verified in Chromium at 3 viewports, 0 console errors; viewers/archive/stills work |
| Update the live site | available with the saved token | `~/.config/deed-page/token` (outside repo); `./scripts/deploy.sh etherealism` |
| Push to GitHub | **still blocked** | no token/SSH; `git push --dry-run` → “could not read Username” |
| `etherealism-final.deed.page` | left untouched | update token for that slug does not exist here |

Prepared but not executed: `exports/etherealism-sync-phase-00-01.tar.gz` + `exports/README.md` (extract → build → commit → push).

## 4 · NOT VERIFIED (do not claim)

Physical iOS/Android, real device rotation, screen readers, CPU-throttled
interaction timing, audio audition, Safari/Firefox network hints (they fall back
to the default budget).

## 5 · OPEN OWNER INPUTS

FilmFreeway URL · GitHub profile decision · direct Delusion screening link ·
press/representation contacts · confirm Delusion + Birth Permit credits as
biography · confirm WhatsApp number may be public · canonical domain choice ·
second-language edition · formal approval of the identity copy.
