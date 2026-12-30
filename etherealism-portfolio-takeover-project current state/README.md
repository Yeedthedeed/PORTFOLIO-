# ETHEREALISM — Salim Bakhouch Portfolio

**Handover snapshot: 30 December 2026.** Current takeover source: this folder. Owner-supplied working website: **https://etherealism.deed.page/**.

> Read [HANDOFF.md](./HANDOFF.md), [CONTINUATION.md](./CONTINUATION.md), and [docs/CURRENT-STATE-ADDENDUM-2026-12-30.md](./docs/CURRENT-STATE-ADDENDUM-2026-12-30.md) before making changes.

## Current project status

- Current takeover folder and app root: `etherealism-portfolio-takeover-project current state/`.
- Current live reference supplied by owner: https://etherealism.deed.page/
- Project is in final-stage stabilisation.
- **Next agent's FIRST task is baseline recovery only:** re-obtain, run, inspect, and document the exact current website state from the committed source. Do not fix the image issue, optimise, redesign, refactor, or alter content during this stage.
- **Image quality / original-delivery issue:** known owner-reported unresolved issue, deliberately deferred until baseline recovery is complete and accepted. See current-state addendum.
- Original media masters remain in repository-root media folders and are immutable.
- Prior recorded build baseline: one `dist/index.html`, 2,485,270 bytes, SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`. Re-run; do not assume this is the current build.

## First task: recover the current functioning state

1. Clone/fetch the latest `main` and verify the actual commit.
2. Inspect this folder's complete source, package files, manifests, assets and handover docs.
3. Install dependencies and run the exact current build and typecheck.
4. Run the application locally and compare its current functioning state with https://etherealism.deed.page/.
5. Verify existing routes, pages, interactions, image mappings, sphere, film ribbons, galleries, film details, About, Contact, audio, background, responsive layouts and keyboard behaviour.
6. Record screenshots, console/network observations, environment details, build output, file hashes and any differences.
7. Resolve missing source/config/assets only as needed to reproduce the current version; do not introduce feature changes.
8. Produce a reproducible baseline report and ask the owner to confirm that the recovered version matches the intended current website.

**Do not investigate or fix the low-resolution / slow-original issue in this first stage.** Record it as a known deferred issue without changing the image pipeline.

## Run locally

```bash
npm ci
npm run dev
npx tsc --noEmit
npm run build
npm run preview
```

## Key project files

- `src/utils/media.ts` — media resolver and delivery scheduler.
- `src/components/AlbumOriginal.tsx`, `MediaImage.tsx` — image rendering primitives.
- `src/components/ScrollSphere.tsx`, `PhotographyGallery.tsx` — photography sphere/archive.
- `src/components/FilmographyGallery.tsx`, `FilmStillsShowcase.tsx`, `FilmDetail.tsx`, `FilmSpiral.tsx` — film content and viewers.
- `src/data/*` — manifests, IDs, ordering and preview relationships.
- `docs/` — project state, architecture, deployment, QA and handover records.

## Invariants

Preserve the deep-blue environment, silver/pearl typography, restrained orange counterlight, Optical Aperture, 36-image sphere, three film ribbons, archive structure, content, original media, manifests, IDs, ordering, album relationships, one audio engine, one background system and single-file build contract.

No original master may be cropped, resized, recompressed, recoloured, filtered, regenerated, converted, renamed, moved, overwritten or duplicated. Do not deploy without explicit owner approval.

## Documentation order

1. [HANDOFF.md](./HANDOFF.md)
2. [CONTINUATION.md](./CONTINUATION.md)
3. [Current-state addendum](./docs/CURRENT-STATE-ADDENDUM-2026-12-30.md)
4. [Handover status](./docs/HANDOVER-STATUS.md)
5. [Project state](./docs/PROJECT-STATE.md)
6. [Architecture](./docs/ARCHITECTURE.md)
7. [Deployment](./docs/DEPLOYMENT.md)
8. [QA checklist](./docs/QA-CHECKLIST.md)
9. [Changelog](./docs/CHANGELOG.md)


## Deferred Stage 2 prompt

The later AI must use [`docs/IMAGE-DELIVERY-REPAIR-PROMPT.md`](./docs/IMAGE-DELIVERY-REPAIR-PROMPT.md) only after Stage 1 baseline recovery has been completed and accepted by the owner. Do not execute that prompt as part of the initial takeover.
