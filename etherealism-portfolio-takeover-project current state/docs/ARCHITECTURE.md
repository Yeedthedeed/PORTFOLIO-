# ARCHITECTURE — ACTUAL IMPLEMENTATION

> **Handover snapshot 30 Dec 2026.** Tailwind v4 now excludes documentation and
> export folders (`@source not "../docs"`, `"../exports"`, `"../*.md"` at the top
> of `src/index.css`), so the production CSS — and therefore the `dist/index.html`
> hash — no longer changes when a document is edited. Application code in `src/`
> is still scanned normally.

**Stack:** React 19.2 · TypeScript 5.9 · Vite 7.3 · Tailwind 4.1 ·
Framer Motion 12.43 · Lenis 1.3.28 (GSAP removed — unused) ·
`vite-plugin-singlefile`. **No new dependency was added in Phases 07/00/01.**

## Composition (`src/App.tsx`)
`MouseProvider` → skip link, scroll progress, `Background` → `Loader`
(AnimatePresence) → main:
`#work` hero (`ChapterGeometry hero`, `MetaCard`, `HeroText`, `Portrait`,
Viewfinder) → `Marquee` → `ScrollSphere` → `FilmSphere` → `FilmSections` →
`FeaturedProject` → `ArchiveLinks` → `About` → `Footer` (Contact) →
`ChapterRail`. Overlays are portalled: `PhotographyGallery`,
`FilmographyGallery` (+ `FilmRibbonPair`, `FilmStillsShowcase`),
`FilmDetail`, `ScrollSphere` album viewer.

Surface swaps go through `runSurfaceTransition()` in `utils/transition.ts`:
synchronous `flushSync`, monotonic generation guard, no View Transitions.

## Background
`src/components/Background.tsx` — Optical Aperture: one SVG instrument behind
everything (z-index 0, `pointer-events:none`), scroll timeline
(`animation-timeline: scroll(root)`), static grain inside `.optical-field`,
no canvas, no RAF, complete static fallback.

## Photography
- `ScrollSphere.tsx`: 36 golden-angle plates; orbit fitted to a safe stage;
  depth scale; ring-open handoff; album viewer (prev/next, filmstrip, keys).
  Off-screen `IntersectionObserver` + in-tick visibility guard; hidden tab
  pause; reduced-motion path.
- `PhotographyGallery.tsx`: 16 albums, nested relationships, scroll lock,
  Escape layering, scroll restoration; Previous/Next album controls and an
  "Album nn / 16" indicator; the rail scrolls the active chip into view.
- `utils/media.ts`: sole resolver (jsDelivr → raw → statically), CORS/binary
  re-mime via Blob, promise cache with failure eviction.

## Filmography
`FilmSections.tsx` renders three `FilmSpiral`s (one shared engine).
Zakia's Clock carries the verified `attribution` lines. `FilmSpiral` builds
frames from baked previews; `FilmDetail` shows preview + master + Retry.
`FilmStillsShowcase` = per-film album.

## Orientation and device views
`useDeviceLayout` keeps `data-layout` (`phone`/`tablet`/`desktop`) and
`data-orientation` (`portrait`/`landscape`) on `<html>`, derived from the
viewport ratio so it always agrees with the CSS media query; `index.html`
mirrors the same logic before first paint. Rotation re-evaluates on `resize`,
`orientationchange`, `visualViewport.resize`, the portrait media query and
`screen.orientation.change`, with late checks at 120/420/900 ms. The appended
"ORIENTATION & DEVICE-VIEW LAYER" blocks in `index.css` hold the short-landscape
hero/header rules, tablet and phone tuning, safe areas and wide-screen rules.

## Motion
`src/motion.ts` — `dur {micro .2, quick .32, base .5, reveal .9, chapter 1.2}`,
`ease {out, in, inOut, surface, linear}`, `distance`, `stagger`, `handoff`,
`transition()`, `travel()`, `delay()`, `motionDuration()`,
`prefersReducedMotion()`. CSS tokens `--mo-*` mirror the same values.

## Audio
`src/audio/SoundEngine.ts` — one `AudioContext`, one master bus, one ambient
bed. Phase 07 replaced the single `cursor()` voice (no 4 kHz whistle, now a
low 118–232 Hz grain); all other voices unchanged. `useSoundEvents.ts`
unchanged. Mute/volume persisted in `cine-audio` / `cine-volume`.

## Identity and contact data
`src/data/personalIdentity.ts` — `IDENTITY` (name, roles, location, education,
certificates, experience, email), `ABOUT_COPY`, `ABOUT_VERSIONS`, `PRACTICES`,
`SELECTED_PROJECTS`, `ZAKIA_ATTRIBUTION`, `CONTACT_COPY`, `FOOTER_COPY`,
`CONTACT_DESTINATIONS` (typed; `enabled` gate), `ENABLED_DESTINATIONS`,
`OWNER_INPUT_SHEET`. `ContactOrbit.tsx` renders only enabled destinations as
semantic links; inline-SVG instruments; copy-to-clipboard with aria-live.

## Data and content counts
81 photographs · 16 albums · 10 collections · 4 nested albums · 36 sphere ·
29 / 50 / 43 = 122 stills · 203 baked previews. Manifests unchanged.

## Unmounted legacy
`LightingEngine`, `LightingLayer`, `ChapterLight`, `Cursor`, `CustomCursor`,
`Arrival`, `AtmosphereCanvas`, `MobileDock`, `Sequence`, `Works`, `Index`,
`Presence`, `Statement`, `Endcard`, `ForegroundLayer`, `SoundToggle`,
`components/layers/*` — preserved, not mounted. Do not revive.

## Image delivery, lazy loading and predictive preloading

`src/utils/media.ts` remains the single resolver **and** the single delivery
scheduler for archive originals. `AlbumOriginal.tsx` is the only tile primitive
(photography archive grid, archive lightbox, film stills album); it no longer
owns a queue. FilmDetail and the sphere album viewer share the same cache.

Flow

```
visible tile / opened image      → resolveAlbumOriginal(url, "critical")
predicted next in album order    → resolveAlbumOriginal(url, "adjacent")
visible grid tile (observer)     → resolveAlbumOriginal(url, "normal")
distant tile / hover / neighbours→ resolveAlbumOriginal(url, "speculative")
```

- **Dedupe** — resolved (LRU 48) and in-flight maps keyed by the original URL;
  a URL is never requested twice. Promotion: if a speculative request becomes
  critical its rank is lowered in place.
- **Priority** — critical > adjacent > normal > speculative; the queue sorts by
  rank, FIFO inside a rank, and the pump respects the adaptive budget.
- **Budget** — `deliveryBudget()` reads `navigator.connection.effectiveType`
  and `saveData`: default concurrency 4, slow / 2G 2, 3G 3; forward window 2
  (1 on slow), back window 1 (0 on slow); grid observer lead 720 px (420 / 240).
  Save-Data and slow connections disable the speculative window entirely.
- **Decode** — an original is marked ready only after `img.decode()` settles.
  A bounded LRU of decoded `HTMLImageElement`s (14; 10 on 4 GB devices; 6 on
  2 GB) keeps the browser memory cache warm without retaining the whole album.
- **Context** — `setAlbumDeliveryContext(key)` bumps a generation token; queued
  speculative tasks from the previous album are dropped. Completed work stays.
- **Prediction** — `preloadAlbumWindow(urls, index, direction)` forecasts the
  next two stills in the album's real order plus one behind, forward or
  backward according to the last step or swipe. It never wraps.
- **Failure** — a failed original is never cached; `AlbumOriginal` retries twice
  at 3 s. `clearOriginalFailure()` also evicts the delivery entry, so the still
  viewer's Retry is genuine.
- **Deployment** — `scripts/deploy.sh` (copied from the repo) builds and PUTs the
  single `dist/index.html` to the deed.page API (`/v1/sites?slug=etherealism`),
  using `DEED_TOKEN` or `~/.config/deed-page/token`. Live URL:
  https://etherealism.deed.page/.
- **No derivatives** — the original URL is the only resource requested; no
  WebP/AVIF or resized copies exist. The browser HTTP cache is the long-term
  store; there is no service worker and no separate blob cache beyond the
  existing MIME re-wrap fallback.
- **Diagnostics** — `<html data-predictive="off">` disables only the speculative
  window (used for A/B measurement); explicit requests are unaffected.

### Update — perceived-speed layer (24 Dec 2026)

Measured first: a sphere plate opens 1.05 s after selection (ring handoff, by
design); the master is a 5–10 MB original; a film still is 4.7–6.2 MB. On an
8 Mbps link one master is therefore 5–10 s of pure transfer, and on CDP-throttled
tests the aggregate throughput is capped regardless of parallelism.

1. **Instant base layer in every viewer.** `.ps-viewer-preview` (sphere album
   viewer) and `AlbumOriginal`'s `preview` prop (archive grid, archive lightbox,
   film stills album) show the baked preview of the *same* photograph at once;
   the untouched master fades in over it. Measured: film still preview 21–43 ms,
   archive preview 163 ms, sphere preview visible before the ring handoff ends.
2. **Tiered scheduler** in `utils/media.ts`: `critical` runs alone (only one at
   a time); `adjacent` at most two and only when no critical work is pending;
   `normal` fills the rest; `speculative` only when nothing else is queued.
   Tiered exclusivity doubled the sphere master rate (19.9 s → 10.4 s on an
   8 Mbps throttle, i.e. line rate for a 10 MB original).
3. **No speculative hover on continuously moving surfaces.** The ribbon and the
   sphere rotate under a still cursor, so hover prediction there queued several
   5–10 MB masters at once and slowed the frame actually clicked. Prediction is
   deterministic: opening an image promotes it to `critical`, and the viewer
   preloads the neighbours in the album’s own order and direction.
4. **Parallel range assembly** for `critical` / `adjacent` masters only: a probe
   (`Range: bytes=0-0`) establishes size, four (or two on 3G) byte ranges are
   fetched and concatenated into one Blob of identical bytes, used for display
   only. Measured 2.2× faster on an unthrottled link; no gain under an aggregate
   bandwidth cap. Blob entries are capped at eight and revoked on eviction.
   Any failure falls back to the single-stream image probe.
