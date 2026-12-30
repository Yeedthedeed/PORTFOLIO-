# ETHEREALISM — Salim Bakhouch Portfolio

Cinematic photography and film portfolio. **Approved identity:** one blue world,
silver/pearl typography, one restrained orange counterlight — the photographs and
film stills are always the subject.

> **Handover snapshot — 30 December 2026.** This workspace holds the latest
> verified source, **live at https://etherealism.deed.page/** (published 30 Dec,
> verified in a browser). GitHub is still behind it. Start with
> [HANDOFF.md](./HANDOFF.md), then [CONTINUATION.md](./CONTINUATION.md).

## Current state

| Field | Value |
|---|---|
| Latest source | this workspace (app root = repo root here; 75 `src` files) |
| Production output | one self-contained `dist/index.html` |
| Build identity | **2,485,270 bytes** · SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb` |
| Typecheck / build | clean / pass; deterministic across rebuilds |
| GitHub | `Yeedthedeed/PORTFOLIO-` · `main` @ `c1f0e474` — **behind this workspace** (49 identical · 24 modified · 2 added) |
| GitHub app folder | `salim-bakhouch-portfolio- code _handoff Latest version/` |
| **Live public URL** | **https://etherealism.deed.page/** — published 30 Dec 2026 (deed.page, free plan, permanent) |
| Older review URL (untouched) | https://etherealism-final.deed.page/ |
| Arena preview (older snapshot) | https://01a21e7f-b28e-7a14-aaef-c9eb810d445e.arena.site/ |
| GitHub push | **not done** — no token in the sandbox |
| Updating the live site | `./scripts/deploy.sh etherealism` (token in `~/.config/deed-page/token`, never commit) |
| Sync bundle | `exports/etherealism-sync-phase-00-01.tar.gz` + `exports/README.md` |

## Run

```bash
npm install
npm run dev
npx tsc --noEmit
npm run build      # dist/ must contain only index.html
npm run preview
```

## What the site contains

Hero / portrait → marquee → **Photography** (36-image sphere over an 81-photo,
16-album, 10-collection archive) → **Filmography** (Delusion of Negation 29,
Zakia's Clock 50, The Birth Permit 43 = **122 stills**) → Featured project →
Archive links → **About** → **Contact** (“Let's shoot!” + communication orbit) →
footer. One Optical Aperture background, one audio engine, one motion token file.
An image-delivery scheduler adds an instant baked preview in every viewer plus
predictive preloading of the next stills in album order.

## Source map

- `src/App.tsx` — page composition; synchronous surface swaps (`utils/transition.ts`).
- `src/components/Background.tsx` — Optical Aperture (scroll-timeline CSS, static grain).
- `src/components/ScrollSphere.tsx` — 36-plate sphere + album viewer.
- `src/components/FilmSections.tsx`, `FilmSpiral.tsx` — three films, one ribbon engine.
- `src/components/PhotographyGallery.tsx`, `AlbumOriginal.tsx` — archive + delivery tile.
- `src/components/FilmStillsShowcase.tsx`, `FilmDetail.tsx` — film stills album + viewer.
- `src/components/About.tsx`, `Footer.tsx`, `ContactOrbit.tsx` — identity + contact.
- `src/data/personalIdentity.ts` — single source of identity copy, CV and destinations.
- `src/utils/media.ts` — sole media resolver **and** delivery scheduler.
- `src/audio/SoundEngine.ts` — sole audio engine. `src/motion.ts` — motion tokens.
- `src/hooks/useDeviceLayout.ts` — `data-layout` + `data-orientation`; rotation handling.

## Documentation

1. [HANDOFF.md](./HANDOFF.md) — master contract
2. [CONTINUATION.md](./CONTINUATION.md) — paste-ready next-agent brief
3. [docs/HANDOVER-STATUS.md](./docs/HANDOVER-STATUS.md) — what exists / verified / blocked
4. [docs/PROJECT-STATE.md](./docs/PROJECT-STATE.md) · [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
5. [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) · [docs/QA-CHECKLIST.md](./docs/QA-CHECKLIST.md)
6. [docs/CHANGELOG.md](./docs/CHANGELOG.md) · [docs/PHASE-00-RECONCILIATION.md](./docs/PHASE-00-RECONCILIATION.md) · [docs/PHASE-07-IDENTITY.md](./docs/PHASE-07-IDENTITY.md)
7. `docs/evidence/` — 26 screenshots; `exports/` — sync bundle

## Non-negotiable invariants

Never crop, resize, recompress, recolour, filter or regenerate original media; no
WebP/AVIF or duplicate images. Do not change manifests, IDs, URLs, ordering or
album relationships. Keep one audio engine, one background, one `dist/index.html`.
Preserve keyboard, focus, Escape, scroll restoration, reduced motion and mobile
fallbacks. Do not invent credits, links or credentials. No deployment without the
owner’s token and approval.
