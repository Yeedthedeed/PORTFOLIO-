# ETHEREALISM — Salim Bakhouch Portfolio

**Handover snapshot: 30 December 2026.** The current takeover source is this folder. The owner-supplied working website is **https://etherealism.deed.page/**.

> Read [HANDOFF.md](./HANDOFF.md), [CONTINUATION.md](./CONTINUATION.md), and [docs/CURRENT-STATE-ADDENDUM-2026-12-30.md](./docs/CURRENT-STATE-ADDENDUM-2026-12-30.md) before changing anything.

## Current project status

- **Current takeover folder:** `etherealism-portfolio-takeover-project current state/` on `main`.
- **Working app root:** this folder (contains `package.json`, `index.html`, `src/`, `vite.config.ts`).
- **Live reference supplied by owner:** https://etherealism.deed.page/
- **Current priority:** resolve the still-open P0 image-quality/original-delivery defect. The owner reports low-resolution-looking images and slow full-view original loading. This is not fixed merely because previous scheduler/preloading work exists.
- **Repository-root media folders:** contain the original photography, film stills, posters and portrait masters. They remain part of the asset source of truth and must not be modified or duplicated.
- **Build baseline recorded by prior handoff:** one self-contained `dist/index.html`, 2,485,270 bytes, SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`. Reproduce it before relying on it.

## Run locally

```bash
npm ci
npm run dev
npx tsc --noEmit
npm run build
npm run preview
```

## Project structure

- `src/utils/media.ts` — shared image resolver and delivery scheduler.
- `src/components/AlbumOriginal.tsx`, `MediaImage.tsx` — image display primitives.
- `src/components/ScrollSphere.tsx`, `PhotographyGallery.tsx` — photography sphere and archive.
- `src/components/FilmographyGallery.tsx`, `FilmStillsShowcase.tsx`, `FilmDetail.tsx`, `FilmSpiral.tsx` — film stills and viewers.
- `src/data/*` — manifests, IDs, ordering, preview assets and identity data.
- `docs/` — project state, architecture, deployment, QA, change history and handover.
- `docs/evidence/` — previously captured QA screenshots.

## Visual and technical invariants

Preserve the approved deep-blue environment, silver/pearl typography, restrained orange counterlight, Optical Aperture, 36-image sphere, three film ribbons, archive structure, original image content, manifests, IDs, order, album relationships, one audio engine, one background system and the single-file production build.

Original masters must never be cropped, resized, recompressed, recoloured, filtered, regenerated, renamed, moved, overwritten or duplicated. Do not introduce WebP/AVIF derivatives or a third-party image service without explicit approval.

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

Historical phase records describe earlier work; later current-state records supersede them. Separate owner-reported symptoms, source-inspected facts, local test results and production-verified results.
