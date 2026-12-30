# ETHEREALISM — CURRENT-STATE ADDENDUM
## Handover correction · 30 December 2026

This addendum supersedes conflicting or stale status statements in earlier project notes. It records the repository state inspected for the next-agent handover and the owner's latest report. It does **not** claim that the image-delivery defect has been fixed.

## 1. Repository and source-of-truth

- Repository: https://github.com/Yeedthedeed/PORTFOLIO-
- Branch: `main`.
- The current takeover snapshot is stored at **`etherealism-portfolio-takeover-project current state/`**.
- GitHub commit `ebf2dd47efebc2a1ec931e831cafff6cea3c18a5` added this snapshot as 121 files. It contains the runnable app source/configuration, project docs, QA evidence and export instructions.
- The latest branch head observed before this addendum was `ebf2dd47efebc2a1ec931e831cafff6cea3c18a5`. The commit created by this addendum will become the new head; use the actual current `main` head when starting work.
- The older folder `salim-bakhouch-portfolio- code _handoff Latest version/` and the previous-version folder are **historical snapshots**, not the starting point for new implementation. Do not overwrite them or copy the new snapshot into them as an assumed sync operation.
- The repository-root media directories contain the original master photographs, film stills, posters and portrait referenced by the project. The takeover folder contains the application source and does not duplicate those masters. Keep the repository-level media in place; do not generate replacement copies.

## 2. Current working website

The owner supplied **https://etherealism.deed.page/** as the current working portfolio URL on 30 December 2026.

The project QA/deployment documents record a 30 December publication and Chromium checks for that URL. Those are historical project records; this handover session did not independently reproduce the browser/network tests. Do not silently substitute `etherealism-final.deed.page` or the older Arena preview. Treat the owner-supplied URL as the current reference unless the owner changes it.

## 3. Critical unresolved issue — image quality and original delivery

**Status: OPEN · P0 · owner-reported · not fixed or independently reproduced in this handover.**

The owner reports that the live site still exhibits recurring image-delivery failures despite the image scheduler, previews and predictive preloading recorded in earlier phase notes:

- Some photographs appear visibly low-resolution instead of showing the intended original.
- Selecting an image in an album or opening full-view can leave the user waiting for the original to load.
- The owner suspects compression, thumbnail/derivative substitution, or regenerated low-resolution replicas; this suspicion is not yet proven.
- Previous claims that preloading, preview-first rendering, scheduler prioritisation or byte-range assembly solved image loading must **not** be treated as proof that original-quality delivery is now correct.

The next agent's first implementation task is to establish the actual root cause from the source, original masters, browser network responses and delivered image dimensions. Do not begin by adding another preloader or changing compression settings.

### Required first inspection

Start with these existing files and trace their callers and data:

- `src/utils/media.ts` — canonical media resolver, scheduler, host selection, byte-range assembly and Blob handling.
- `src/components/AlbumOriginal.tsx` — album tile, preview layer, original source and load/error state.
- `src/components/MediaImage.tsx` — shared image rendering/fallback behaviour.
- `src/components/PhotographyGallery.tsx` and `src/components/ScrollSphere.tsx` — photography archive and sphere viewer.
- `src/components/FilmographyGallery.tsx`, `src/components/FilmStillsShowcase.tsx`, `src/components/FilmDetail.tsx`, `src/components/FilmSpiral.tsx` — film stills and full-view paths.
- `src/data/photographyManifest.ts`, `src/data/filmStills.ts`, `src/data/birthPermit.ts`, and preview modules — source URL, ID, preview and album mappings.
- Repository-root original media directories — master files and metadata.

The source currently contains a shared delivery scheduler, priority tiers, baked preview layers, image decode readiness, predictive preloading and optional parallel byte-range assembly into a Blob. These are implementation facts, **not evidence that the correct original is always what the browser ultimately displays**. In particular, distinguish a deliberately temporary baked preview from the final original; do not mark a preview as a successfully loaded master.

### Required evidence before a fix is accepted

For representative sphere, photography-album, film-still and full-view images:

1. Identify the exact original master by stable ID, path, pixel dimensions, format, file size and SHA-256.
2. Capture the exact browser request URL(s), redirects, response status/headers, response content type, transfer/resource size, cache state and initiator.
3. Record the delivered image's natural dimensions and verify its visual fidelity against the master. A byte hash may differ after a legitimate transport representation; dimensions and decoded visual fidelity must still be checked.
4. Determine whether the browser first displays a baked preview, a transformed CDN response, a wrong manifest URL, a stale cached asset, or the original.
5. Verify that full-view mode resolves the exact selected image's original and does not repeatedly download it after a successful load.
6. Check whether the range-assembly path returns the complete original bytes and whether Blob URLs are reused safely.
7. Reproduce with cold and warm cache, slow and normal network, album switching and rapid next/previous navigation.

Do not change, resize, recompress, convert, crop, recolour, regenerate, rename, move, overwrite or duplicate original masters. Do not create WebP/AVIF derivatives. Do not alter manifests or album order unless evidence proves a mapping defect and the owner approves the specific change.

## 4. Existing QA baseline — historical, not a pass for the open incident

The prior handover records:
- `npx tsc --noEmit` clean and `npm run build` passing.
- One-file `dist/index.html` output, 2,485,270 bytes, SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`.
- Earlier Chromium viewport and interaction checks.
- Earlier image-delivery A/B measurements and preview timings.

These values are the previously documented baseline. Re-run the typecheck/build and image-specific network/quality tests in the actual checkout before relying on them. Earlier A/B timings measured selected navigation paths; they do not establish that every image is delivered at original quality.

## 5. GitHub handover status and entry points

The takeover snapshot is now committed on GitHub. The older repository-root README/HANDOFF and older active-folder documentation previously pointed agents to the November source and `etherealism-final.deed.page`; those pointers are superseded by this handover correction.

Start from:
1. Repository-root `README.md` and `HANDOFF.md`.
2. This folder's `README.md`, `HANDOFF.md`, and `CONTINUATION.md`.
3. `docs/HANDOVER-STATUS.md`, `docs/PROJECT-STATE.md`, `docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md`, `docs/QA-CHECKLIST.md`, `docs/CHANGELOG.md`.
4. This file: `docs/CURRENT-STATE-ADDENDUM-2026-12-30.md`.

The commit's file list contains `exports/README.md`, but **does not contain** the referenced `exports/etherealism-sync-phase-00-01.tar.gz`. Do not assume that archive is present or use its instructions as proof that a bundle can be extracted. The source snapshot itself is in this folder.

## 6. Rules for the next agent

- Do not redesign ETHEREALISM; it is in final-stage stabilisation.
- First reproduce the current website and image defect, then trace the actual image pipeline.
- Preserve original masters and all existing visual identity, sphere/ribbon geometry, manifests, IDs, order, album relationships, audio/background/motion architecture.
- Make the smallest evidence-led correction; no speculative rewrites or new image services.
- Do not deploy or alter hosting configuration as part of diagnosis. Obtain owner approval before any production release.
- Keep docs, changelog, QA evidence and handover synchronized with every confirmed code change.
- Separate **owner-reported**, **source-inspected**, **locally tested**, and **production-verified** facts. Never promote one category into another.
