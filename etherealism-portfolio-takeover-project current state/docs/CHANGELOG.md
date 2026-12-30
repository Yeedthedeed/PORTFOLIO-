# CHANGELOG

## 30 December 2026 — Handover sequencing corrected
- Reframed the incoming model's first task as complete current-state website recovery and reproducibility.
- Explicitly deferred the known image-quality/original-delivery issue to a subsequent AI after owner acceptance of the recovered baseline.
- Added strict Stage 1 exclusions: no image-pipeline changes, optimisation, redesign, refactor, derivative generation or deployment.
- Updated README, master handoff, continuation brief, current-state addendum, handover status, project state and QA checklist.
- No application source, manifests, original media or deployment configuration changed.

## 30 December 2026 — Earlier handover documentation updates
The following historical notes are retained for traceability. Current sequencing is defined by the top-level current-state documents and addendum.


## 30 December 2026 — Current takeover snapshot and image incident reopened
- Added the current takeover project snapshot under `etherealism-portfolio-takeover-project current state/` on GitHub `main`.
- Added `docs/CURRENT-STATE-ADDENDUM-2026-12-30.md` to identify the current source folder, owner-supplied website URL, prior verification baselines and handover boundaries.
- Updated the current folder's README, HANDOFF and CONTINUATION to make the next agent start from this snapshot and investigate the unresolved image-quality/original-delivery incident first.
- Updated handover status, project state, deployment boundaries and QA checklist so prior image scheduler/preloading work is not misrepresented as a verified permanent fix.
- Updated repository-root README and HANDOFF to point to the current takeover folder rather than the superseded November source folder.
- No application source code, manifests, original media, build output or hosting configuration was changed in this documentation pass.
- No production deployment was performed.
- The owner's reported image issue remains OPEN; root cause and permanent fix require browser/network evidence and comparison against original masters.

## 30 December 2026 — Prior project records (historical)
The entries below preserve earlier implementation and deployment history. Their status claims are historical and must not override the current open incident recorded above.



## 30 December 2026 — Deployment to deed.page (live)
- **Published** the verified build to https://etherealism.deed.page/ (deed.page API,
  slug `etherealism`, permanent, free plan, version v1) with the project's
  `scripts/deploy.sh` (copied into the workspace from the repo).
- `index.html`: canonical, `og:url` and JSON-LD now point to
  `https://etherealism.deed.page/` (previously the Arena preview URL).
  New build identity: **2,485,270 bytes** · SHA-256
  `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb` (deterministic;
  redeploy returned `unchanged: true`).
- `src/index.css`: `@source not "../scripts"` added next to the docs/exports
  exclusions (documentation and tooling never affect the built CSS).
- Verified live in Chromium at 1440×900, 390×844, 844×390: title, canonical, 36
  sphere cards, 122 frames, 0 overflow, 0 console errors, 0 failed requests;
  sphere viewer, archive, album stepping and still viewer all work. Served bytes
  2,486,291 = build + 1,021-byte deed.page badge (the only difference).
- Update token saved outside the repo at `~/.config/deed-page/token`; the one-time
  claim link from the deploy response was handed to the owner (not stored in the repo).
- `etherealism-final.deed.page` and the Arena preview remain on older builds,
  untouched. GitHub push remains blocked (no token in the sandbox).
- Docs updated to the live state: HANDOFF, README, CONTINUATION,
  HANDOVER-STATUS, PROJECT-STATE, DEPLOYMENT, QA-CHECKLIST, exports/README.

## 30 December 2026 — Handover consolidation
- Re-verified the workspace snapshot end to end: typecheck clean, build pass, one
  `dist/index.html`, 2,485,270 bytes, SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`.
  All features from Phases 00–14 are present in source (identity copy, orientation
  layer, album controls, delivery scheduler, instant previews, range assembly).
- **Build determinism fix:** Tailwind v4 now excludes docs and exports
  (`@source not "../docs"`, `"../exports"`, `"../*.md"` in `src/index.css`). Before
  this, editing any markdown changed the CSS and the build hash; now the same
  source always yields the same hash.
- **GitHub moved:** remote `main` is now `c1f0e4740b224cde2b9a638c9bbbb4ef39c8bde4`
  (25 Dec 2026, older baseline). Delta vs this workspace: 49 identical · 24 changed ·
  2 added · 0 missing. Push still impossible here (no token).
- Rewrote the handover set for the next agent: `HANDOFF.md`, `README.md`,
  `CONTINUATION.md`, `docs/HANDOVER-STATUS.md` (new), `docs/PROJECT-STATE.md`,
  `docs/DEPLOYMENT.md`, `docs/QA-CHECKLIST.md`, architecture header note,
  refreshed `exports/` bundle. No application behaviour was changed in this pass.

## 24 December 2026 — Owner copy & contact-icon revision
- Professional title set to **Filmmaker & Screenwriter | Director of Photography |
  Colorist | Gaffer | Visual Artist** (data, About, footer, hero, JSON-LD).
- **About** rewritten from the owner's supplied bio (enhanced): filmmaker &
  screenwriter across cinematography, lighting and colour grading; visual
  development plus hands-on direction/production experience; multicultural
  crews; development → production → post. Heading: "I write the film, light it,
  and finish its colour."
- **Experience links:** DoP/Colourist/Gaffer → Zakia's Clock; First AD → The
  Birth Permit; Screenwriter & Director → Delusion of Negation.
- **Hero side note** changed from "Now Filming" to **Latest projects ·
  Delusion of Negation · Completed · Director & Screenwriter** with a link and a
  restrained hover response. Marquee highlights now list real disciplines only
  (no 35mm / Large Format / Anamorphic). Hero captions retitled; "Selected
  works · film & photography".
- **Contact:** headline is now **"Let's shoot!"**; the four orbit icons are
  recognisable app tiles (Gmail, Instagram, WhatsApp, Letterboxd) drawn as
  original inline SVG, each with its own hover/focus animation and a static
  reduced-motion state.
- Metadata updated to match the new title; build re-verified.

## 24 December 2026 — Phase 00 reconciliation + Phase 01 audit
- Reconciled this workspace against GitHub `main` @ `32205b59`: 55 identical,
  18 modified, 2 added, 0 missing. Push/deploy blocked by missing credentials
  (documented in DEPLOYMENT.md); nothing was pushed or published.
- Verified the working site `01a21e7f…arena.site` in a browser and corrected the
  metadata (title, description, author, canonical, og:url, JSON-LD) to it.
  Removed the obsolete `salim-bakhouch-portfolio-e0d2e5c9` domain.
- **About rewritten** from the owner's verified CV — introduction, profile,
  four roles with dates, two qualifications, two certificates. Replaced the
  seven-movement interpretive prose and removed the equipment list.
- Hero: fixed caption wrapping; removed unverified location/date/genre claims.
- Zakia's Clock: verified attribution (Saoussen Tabia; Bakhouch & Safta; colour
  Bakhouch) and format "Docu-fiction short".
- Documentation set reconciled: README, HANDOFF, CONTINUATION, PROJECT-STATE,
  ARCHITECTURE, DEPLOYMENT, QA-CHECKLIST, CHANGELOG, PHASE-07-IDENTITY,
  PHASE-00-RECONCILIATION.

## Earlier phases in this workspace (chronological)
- **Phase 10 regression:** still viewer always shows the photograph (baked
  preview base layer + master + Retry); resolver evicts failures.
- **Phase 08 motion:** `motion.ts` tokens wired into live surfaces; synchronous
  surface coordinator with generation guard; Escape safety net for archives.
- **Phase 07 identity:** About/Contact identity, `personalIdentity.ts`,
  Communication Orbit, verified destinations, removal of placeholder emails.
- **Cursor voice:** 4.18 kHz whistle replaced by a low 118–232 Hz grain.
- **Sound identity:** one AudioContext, one master; original synthesis.
- **Phase A/AA + Phase B:** sphere safe area and edge writing; ribbon scale;
  Optical Atlas (later reverted).
- **Phase 06 baseline (repo, 27 Nov):** Optical Aperture, corrected spacing.

## 24 December 2026 — Orientation, device-view & responsive revision
- **Rotation support:** `useDeviceLayout` and the pre-paint bootstrap in
  `index.html` now write `data-orientation` (portrait/landscape) alongside
  `data-layout`. Orientation follows the **viewport** exactly as CSS
  `(orientation: portrait)` does; `screen.orientation` (which describes the
  physical display, including a desktop monitor) is only consulted when width
  equals height. Updates are coalesced per frame on `resize`, `visualViewport
  resize`, `orientationchange`, the `(orientation: portrait)` media query and
  `screen.orientation` change, with follow-up checks at 120/420/900 ms because
  mobile browsers publish new dimensions late.
- **Orientation CSS layer** (appended to `src/index.css`):
  - short landscape (≤520 px high): hero now fits the rotated viewport
    (was 620 px in a 390 px window); side note compacts; the two captions that
    would cross the portrait are withdrawn; the header reduces to logo + menu
    (the menu still exposes every chapter, sound and layout switching); the
    portrait keeps its natural aspect, centred.
  - landscape tablets 768–1366: tuned nameplate, side note, 4-column orbit,
    heading scale.
  - portrait tablets: single-column About, 2-column orbit, portrait height
    fitted.
  - short portrait phones (≤700 px high): fitted hero, compact orbit, smaller
    contact heading.
  - notch / home-indicator safe areas in both orientations; very large displays
    (>1800 px) get a wider grid and larger headings.
- **View changes:** `Nav` top links, audio cluster and centre tag received
  classes (`nav-toplink`, `nav-audio`, `nav-centre-tag`); the hero side note
  got `hero-side-note`. No behaviour, order or content changed.
- Verified: 15 viewport/orientation pairs including rotation simulation
  (phone portrait → landscape → portrait; tablet portrait → landscape) with
  `data-orientation` updating correctly, hero fitting each viewport, 0 overflow,
  0 console errors, 36 cards / 122 frames intact.

## 24 December 2026 — Album discoverability, dependency hygiene, performance record
- **Photography archive:** added explicit **Previous album / Next album** controls
  and an **"Album nn / 16"** live indicator in the album header (wraps through
  all sixteen albums, 36 px hit area, 3 px focus outline). The album rail now
  scrolls the active chip into view on change. Works identically on desktop and
  phone; no manifest, ID, ordering or asset touched.
- **Dependencies:** removed unused `gsap` (installed but never imported). Runtime
  dependencies are now `clsx, framer-motion, lenis, react, react-dom,
  tailwind-merge`. No additions.
- **Performance record (first measured run, headless Chromium):** desktop
  1440×900 — DOMContentLoaded 209 ms, load 210 ms, FCP 408 ms, 0 failed requests;
  phone 390×844 at 4× CPU throttle + Slow-4G profile — 0 failed requests, 36
  sphere cards and 160 images present. Long tasks of 51–103 ms were recorded
  during the very first load in the headless shell; not profiled on real devices.
- **Deployment:** re-checked for credentials — none present (`env` has no
  tokens; no deploy CLI; no git remote). Arena preview still serves a frozen
  Phase 07 snapshot; deed.page serves the 27 Nov build. **Not published.**

## 24 December 2026 — Advanced image delivery, lazy loading & predictive preloading
- **One scheduler in `src/utils/media.ts`**: dedupe, four-rank priority
  (critical → adjacent → normal → speculative), adaptive concurrency/window
  from `navigator.connection` (effectiveType, saveData) and `deviceMemory`,
  decode readiness via `img.decode()`, bounded decoded-image LRU, generation
  scoped speculative cancellation, failure eviction and retry.
  `AlbumOriginal.tsx` now consumes it instead of running a private queue; its
  observer margin is adaptive; aspect ratio is reserved once measured.
- **Predictive preloading** on the photography archive (album context, tile
  hover/focus, lightbox index in the direction of travel), the film stills
  album (open, tile hover/focus, viewer index), the still viewer (neighbours)
  and the sphere album viewer (pos ± direction); sphere plates warm their
  master on hover/focus after 140 ms.
- **Measured A/B** (same build, `data-predictive=off` vs on; 1440×900,
  Chromium 159, CDP throttle 120 ms / 6 Mbps, cold cache, Cosmito album 14):
  step to still 02: 19 ms (cached) both; step to still 03: **26.4 s off → 1.7 s
  on**; step 04 remains network-bound (large originals share the link).
  Earlier run on the 5-photo album: step 03 **22.8 s → 0.47 s**.
- Manifests and preview modules verified byte-identical to GitHub; **no
  derivative image files** generated; no new dependency.

## 24 December 2026 — Perceived-speed layer for selected images
- Instant baked preview under every viewer master: sphere album viewer,
  archive grid + lightbox, film stills album, still viewer.
- Tiered scheduler (`critical` exclusive → `adjacent` ≤2 → `normal` →
  `speculative`); opened image is always promoted to critical.
- Removed speculative hover preloading on the rotating ribbon and sphere plates
  (it queued several masters at once and slowed the clicked frame).
- Parallel byte-range assembly (2–4 ranges → one Blob, display only) for the
  opened image; blob LRU 8.
- Measured (Chromium, 1440×900, CDP 8 Mbps/120 ms): preview 21–43 ms for a
  film still, 163 ms archive, < 1.1 s sphere (after the 1.05 s ring handoff);
  sphere master 19.9 s → 10.4 s at line rate after critical exclusivity.
  Still honest: a 5–10 MB master still needs its transfer time on a slow link.
