# ETHEREALISM — MASTER HANDOFF
## Current takeover contract · 30 December 2026

**Project:** ETHEREALISM — Salim Bakhouch Portfolio  
**Repository:** https://github.com/Yeedthedeed/PORTFOLIO-  
**Current project folder:** `etherealism-portfolio-takeover-project current state/`  
**Working app root:** this folder  
**Owner-supplied current website:** https://etherealism.deed.page/

> **Read first:** `CONTINUATION.md` and `docs/CURRENT-STATE-ADDENDUM-2026-12-30.md`. The addendum records the latest known state and the unresolved P0 image-delivery incident. If an older document conflicts with this handoff or the actual source, investigate and document the discrepancy; do not silently assume the older statement is correct.

## 1. Current source of truth

The folder containing this file is the current takeover snapshot committed on `main`. It contains the React 19 / TypeScript / Vite application, package configuration, documentation, QA evidence and continuation brief.

The original photographs, film stills, posters and portrait remain in the repository-root media folders. These are the master assets. The takeover folder references them through the project's existing asset/data structure; do not move or duplicate them.

The older `salim-bakhouch-portfolio- code _handoff Latest version/` folder and `Salim Bakhouch Portfolio code documents previous version/` are historical snapshots. Do not use either as the current starting point.

## 2. Current website

The owner supplied **https://etherealism.deed.page/** as the current working portfolio URL on 30 December 2026. Use it as the visual/behavioural reference. Older Deed and Arena URLs are historical snapshots unless the owner explicitly changes the reference.

Prior project records state that this Deed URL was published and browser-checked on 30 December. This handover session has inspected the repository records but has not independently repeated all live browser/network QA. Preserve that distinction.

## 3. Immediate P0 issue — original image quality and loading

**OPEN · NOT FIXED · OWNER-REPORTED · FIRST PRIORITY**

The owner reports a recurring defect:
- Some images appear low-resolution rather than showing the intended original.
- Opening photographs in albums or full-view can leave the original loading for an extended period.
- The owner suspects compression, derivative substitution or low-resolution replicas; this is a hypothesis, not an established root cause.

Previous implementation records describe a shared scheduler, priority tiers, baked previews, predictive preloading, decode readiness and parallel byte-range assembly. Those features do not prove that the correct original is ultimately displayed or that it is promptly available.

The next agent must reproduce and diagnose the issue before changing the image pipeline. Start with:
- `src/utils/media.ts`
- `src/components/AlbumOriginal.tsx`
- `src/components/MediaImage.tsx`
- `src/components/ScrollSphere.tsx`
- `src/components/PhotographyGallery.tsx`
- `src/components/FilmographyGallery.tsx`
- `src/components/FilmStillsShowcase.tsx`
- `src/components/FilmDetail.tsx`
- `src/components/FilmSpiral.tsx`
- `src/data/photographyManifest.ts`, `filmStills.ts`, `birthPermit.ts` and preview modules
- repository-root original media folders.

Trace the complete path: master file → manifest/ID → source URL → resolver/host selection → network response → cache → decoded image → rendered view.

For representative images, record the original file's identity, dimensions, format, size and SHA-256; exact browser request URL, redirects, response headers/status, transfer size and cache state; delivered natural dimensions; and visual fidelity against the master. Verify sphere, photography album, film stills and full-view paths with cold/warm cache and normal/slower network conditions.

Do not:
- alter, recompress, resize, crop, recolour, regenerate, rename, move, overwrite or duplicate original masters;
- silently substitute a preview or derivative for the original;
- generate WebP/AVIF derivatives;
- rewrite manifests, IDs, order or album relationships without evidence and owner approval;
- add another speculative preloader, image service or complex engine before identifying the actual cause;
- claim resolution based only on a screenshot or a faster preview.

The fix must prove correct master identity, appropriate delivered dimensions and visual fidelity, full-view original resolution, request reuse/cache behaviour and no regressions.

## 4. Existing implementation and design invariants

The project includes a cinematic blue environment, silver/pearl typography, restrained orange counterlight, Optical Aperture background, photography sphere, film ribbons, photography and film archives, About and Contact, one global audio engine, one background system, motion tokens and a single-file production build.

Preserve the existing design and interactions. This is final-stage stabilisation, not a redesign.

Protect:
- all original media masters;
- manifests, preview relationships, IDs, URLs, album ordering and collection relationships;
- sphere and ribbon geometry, motion and interaction;
- existing identity and film credits;
- keyboard, focus, Escape, scroll restoration and reduced-motion behaviour;
- single audio/background architecture and single-file build contract.

## 5. Build and verification baseline

Prior project records state:
- `npx tsc --noEmit` clean;
- `npm run build` succeeds;
- exactly one `dist/index.html`;
- output 2,485,270 bytes, SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`.

These are historical recorded values. Re-run `npm ci`, typecheck and build in the actual checkout before relying on them. Re-run image-specific network and fidelity tests separately.

## 6. Required working method

1. Read the continuation and current-state addendum.
2. Inspect the live reference and actual current source.
3. Reproduce the image issue and collect evidence.
4. Establish the root cause before implementation.
5. Make the smallest evidence-led correction.
6. Verify original-file integrity, delivered resolution, network/cache behaviour and full-view experience.
7. Regression-test the entire existing site.
8. Update docs, QA evidence and changelog to match actual code.
9. Report exactly what was source-inspected, tested locally and verified in production.

Do not deploy or change hosting configuration without explicit owner approval. Never claim a commit, deployment or test that did not happen.
