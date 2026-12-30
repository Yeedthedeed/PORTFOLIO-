# CONTINUATION — NEXT MODEL / AGENT TAKEOVER
## ETHEREALISM · 30 December 2026

You are taking over the final-stage stabilisation of **ETHEREALISM — Salim Bakhouch Portfolio**.

**Repository:** https://github.com/Yeedthedeed/PORTFOLIO-  
**Current branch:** `main`  
**Current project folder / app root:** `etherealism-portfolio-takeover-project current state/`  
**Owner-supplied working website:** https://etherealism.deed.page/

## Read before doing anything

1. `HANDOFF.md`
2. `docs/CURRENT-STATE-ADDENDUM-2026-12-30.md`
3. `docs/HANDOVER-STATUS.md`
4. `docs/PROJECT-STATE.md`
5. `docs/ARCHITECTURE.md`
6. `docs/DEPLOYMENT.md`
7. `docs/QA-CHECKLIST.md`
8. `docs/CHANGELOG.md`

The folder `salim-bakhouch-portfolio- code _handoff Latest version/` and the previous-version folder are historical. Start from the current takeover folder. Original master media remains in the repository-root media directories; preserve it in place.

## Immediate assignment: fix the unresolved image-delivery defect

The owner reports that the current website still sometimes displays low-resolution-looking photographs instead of the intended originals. Opening a photograph in an album or full-view can also take too long while the original loads. The owner suspects compression, low-resolution derivative substitution or regenerated replicas, but the cause has **not** yet been proven.

**This is an open P0 incident. Do not claim it is fixed.**

Prior work already introduced:
- a shared resolver and delivery scheduler in `src/utils/media.ts`;
- priority tiers and request deduplication;
- baked preview layers;
- predictive preloading;
- image decode readiness;
- parallel byte-range assembly for selected masters;
- retries and bounded caches.

These features are part of the current source, but earlier performance measurements only establish selected tested paths. They do not establish original-file fidelity across every view. The owner's current report means the issue must be reopened and diagnosed.

### Required first action

Trace and test the entire image path:

`original master → manifest/ID → source URL → resolver/host → browser request/response → cache → decoded image → rendered component`.

Inspect these first:
- `src/utils/media.ts`
- `src/components/AlbumOriginal.tsx`
- `src/components/MediaImage.tsx`
- `src/components/ScrollSphere.tsx`
- `src/components/PhotographyGallery.tsx`
- `src/components/FilmographyGallery.tsx`
- `src/components/FilmStillsShowcase.tsx`
- `src/components/FilmDetail.tsx`
- `src/components/FilmSpiral.tsx`
- `src/data/photographyManifest.ts`, `filmStills.ts`, `birthPermit.ts` and preview modules;
- repository-root master media folders.

For representative photography sphere, photography album, film still and full-view images:
1. Identify the exact master using stable ID, path, format, dimensions, byte size and SHA-256.
2. Capture the actual request URL, redirects, response status/headers, content type, transferred/resource size, cache state and initiator.
3. Record the delivered image's natural dimensions and compare visual fidelity to the master.
4. Determine whether the displayed pixels are a baked preview, transformed CDN response, wrong manifest target, stale cache entry or actual original.
5. Verify that full-view mode uses the selected image's correct original and that repeated opening reuses valid cached data.
6. Inspect the range-assembly/Blob path for completeness, identity, memory lifetime and fallback behaviour.
7. Test cold and warm cache, normal and slower network, album switching, and rapid next/previous navigation.

Do not start by adding more preloading. Do not compress, resize, crop, recolour, regenerate, convert, rename, move, overwrite or duplicate original masters. No WebP/AVIF derivative generation or new third-party image service without explicit owner approval.

### Acceptance criteria

The issue is only resolved when evidence demonstrates:
- correct original master mapping for every tested image;
- no unintended low-resolution substitution;
- delivered dimensions and visual fidelity match the expected original;
- full-view mode loads the correct original;
- repeated opening does not cause unnecessary duplicate downloads;
- preloaded resources are reused correctly;
- cold/warm cache and slower-network behaviour are reliable;
- album navigation has no stale-state or mapping race;
- all original files, manifests, IDs and album order remain intact;
- no regression to ETHEREALISM's design or interactions.

## Existing project state

The portfolio is already in final stages. Preserve its approved blue / silver / restrained orange visual identity, Optical Aperture, 36-image photography sphere, three film ribbons, 81 photographs, 16 albums, 10 collections, 122 film stills, About/Contact identity, single audio engine, single background system and single-file build.

Prior documented baseline: `npx tsc --noEmit` clean; `npm run build` pass; one `dist/index.html`, 2,485,270 bytes, SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`. Reproduce it before relying on it; it is a recorded baseline, not a fresh verification.

## Workflow and boundaries

- First reproduce, inspect, measure and diagnose.
- Then propose and implement the smallest proven fix.
- Preserve source masters and existing design/architecture.
- Update the documentation, QA evidence and changelog with every confirmed change.
- Distinguish owner-reported symptoms, code-inspected facts, local test results and production-verified results.
- Do not deploy, change hosting or publish another slug without explicit owner approval.
- Never invent test results, file hashes, credits, links or credentials.

Your first response to the owner should acknowledge the open image-delivery incident and state the exact diagnostic plan. Do not start redesigning the portfolio.
