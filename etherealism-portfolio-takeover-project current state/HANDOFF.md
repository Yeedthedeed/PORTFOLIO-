# ETHEREALISM — MASTER HANDOFF
## Handover snapshot · 30 December 2026 · READ THIS FIRST

**Project:** ETHEREALISM — Salim Bakhouch Portfolio
**Owner:** Salim Bakhouch — Filmmaker & Screenwriter | Director of Photography |
Colorist | Gaffer | Visual Artist
**Brand / universe:** ETHEREALISM. **Author:** Salim Bakhouch.
**Repository:** https://github.com/Yeedthedeed/PORTFOLIO-
**This workspace:** the latest, verified source (app root = workspace root).

> Read this file first, then `CONTINUATION.md`, `docs/HANDOVER-STATUS.md`,
> `docs/PROJECT-STATE.md`, `docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md`,
> `docs/QA-CHECKLIST.md`, `docs/CHANGELOG.md`. Source code is authoritative if
> any sentence here disagrees with it.

---

## 1. THE ONE-MINUTE STATE

| Item | Verified value |
|---|---|
| Latest source | **this workspace** (`src/` 75 files, app root = repo root here) |
| Typecheck | `npx tsc --noEmit` → clean |
| Build | `npm run build` → pass; `dist/` = exactly `index.html` |
| Output | **2,485,270 bytes** · SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb` |
| Determinism | two consecutive builds identical; build is now independent of doc text (`@source not` added in `src/index.css`) |
| Runtime deps | `clsx 2.1.1`, `framer-motion ^12.43.0`, `lenis ^1.3.28`, `react 19.2.6`, `react-dom 19.2.6`, `tailwind-merge 3.4.0` |
| Dev deps | `@tailwindcss/vite 4.1.17`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react 5.1.1`, `playwright ^1.65.1`, `sharp ^0.35.5`, `tailwindcss 4.1.17`, `typescript 5.9.3`, `vite 7.3.7`, `vite-plugin-singlefile 2.3.0` |
| GitHub | `main` @ `c1f0e4740b224cde2b9a638c9bbbb4ef39c8bde4` (25 Dec 2026) — **behind this workspace** |
| GitHub delta | 73 repo files vs 75 here: **49 identical · 24 modified · 2 added · 0 missing** |
| **Live public URL** | **https://etherealism.deed.page/** — published 30 Dec 2026, deed.page free plan, permanent, version v1 |
| Update token | stored at `~/.config/deed-page/token` (outside the repo, mode 600). Never commit it. |
| GitHub sync access | **none in this sandbox** (no token, not a git repo) → **NOT PUSHED** (deploy is done, push is not) |
| Export bundle | `exports/etherealism-sync-phase-00-01.tar.gz` (full source + docs + evidence + apply instructions) |

### Deployment reality (verified 30 Dec 2026)
| URL | What it serves |
|---|---|
| **https://etherealism.deed.page/** | **THE LIVE SITE — this workspace's latest build.** HTTP 200, 2,486,291 bytes as served = 2,485,270-byte build + 1,021-byte injected deed.Page badge. Verified in Chromium: title, canonical, 36 cards, 122 frames, viewers, 0 console errors. |
| https://etherealism-final.deed.page/ | Older review build (27 Nov). **Untouched** — its update token does not exist here. |
| https://01a21e7f-b28e-7a14-aaef-c9eb810d445e.arena.site/ | Arena wrapper of an earlier snapshot. Not the reference any more. |

Canonical, `og:url` and JSON-LD in `index.html` now point to
`https://etherealism.deed.page/`.

---|---|
| https://01a21e7f-b28e-7a14-aaef-c9eb810d445e.arena.site/ | Arena wrapper → iframe `?embed=true` → a **frozen earlier snapshot** (old title, old About, no delivery layer). Does not auto-update from this workspace. |
| https://etherealism-final.deed.page/ | Older 27 Nov build. Untouched. |
| **No URL serves the current build.** | It exists only in `dist/index.html` and the export bundle until a republish/deploy happens. |

**Deployment is done and verified; the GitHub push is still blocked.** A push
fails with `fatal: could not read Username for 'https://github.com'` (no token in
the sandbox). To update the live site: `./scripts/deploy.sh etherealism` (the
script reads `~/.config/deed-page/token` automatically; or pass `DEED_TOKEN`).

---

## 2. WHAT HAS TO HAPPEN NEXT (order matters)

1. `npm install` → `npx tsc --noEmit` → `npm run build`; confirm `dist/` has one `index.html`
   and the hash above.
2. **Update the live site** after any change: `./scripts/deploy.sh etherealism`
   (token at `~/.config/deed-page/token`; do not commit it). Verify the URL afterwards.
3. **Sync to GitHub** (owner token required) — extract the bundle into
   `salim-bakhouch-portfolio- code _handoff Latest version/` in a clone of
   `Yeedthedeed/PORTFOLIO-`, build, commit, push to `main`, then verify the remote tree.
   Never force-push over newer remote work; pull first. (Still outstanding.)
4. Owner follow-ups: claim the new site with the one-time claim link from the
   deploy response to set up edit / recovery access; the free plan shows a small
   “Published with deed.page” badge (removal is a paid option — owner's call).

The workspace is an ephemeral sandbox: treat GitHub + the export bundle as the
durable artefacts and keep the bundle current after any change.

## 3. FILE DELTA versus GITHUB `c1f0e474`

**Added locally (2):** `src/components/ContactOrbit.tsx`, `src/data/personalIdentity.ts`.

**Modified locally (24):** `src/App.tsx`, `src/audio/SoundEngine.ts`,
`src/components/{About, AlbumOriginal, ArchiveLinks, FeaturedProject, FilmDetail,
FilmSections, FilmSpiral, FilmStillsShowcase, FilmographyGallery, Footer, HeroText,
Loader, Marquee, MetaCard, Nav, PhotographyGallery, ScrollSphere}.tsx`,
`src/hooks/useDeviceLayout.ts`, `src/index.css`, `src/motion.ts`,
`src/utils/media.ts`, `src/utils/transition.ts`.

**Also changed but outside `src/`:** `index.html` (title, description, author,
Twitter, JSON-LD, canonical + og:url → the Arena URL, pre-paint layout and
orientation bootstrap), `package.json` / `package-lock.json` (GSAP removed),
`README.md`, `HANDOFF.md`, `CONTINUATION.md`, `docs/*`,
`exports/*` (bundle + instructions). QA screenshots live in `docs/evidence/`.

**Unchanged and byte-identical to GitHub (the protected core):** every data
module (`src/data/*` including all manifests, previews and baked preview assets),
`src/components/Background.tsx`, `src/components/layers/*`, `src/main.tsx`,
`src/lib/lightbox.tsx`, `src/hooks/{useLenis, useMouse, useSoundEvents,
useLightboxBridge}.ts`, `src/utils/cn.ts`, `src/assets/portraitInline.ts`,
`src/lighting/*` and the unmounted legacy components. `SoundEngine.ts` differs
only in the cursor voice; `useDeviceLayout.ts` differs by orientation tracking.

---

## 4. WHAT THE SITE IS (feature inventory)

Sections, in order: Loader → Nav → Hero (MetaCard, HeroText, Portrait,
Viewfinder) → Marquee → **Photography** (36-plate golden-angle sphere + album
viewer) → **Filmography** (three stacked films, one shared `FilmSpiral` engine) →
Featured Project → ArchiveLinks → **About** → **Contact / Footer** → ChapterRail,
with portalled archives.

- **Content:** 81 photographs · 16 albums · 10 collections · 4 nested albums ·
  36 sphere entries · Delusion of Negation 29 · Zakia's Clock 50 · The Birth
  Permit 43 = **122 stills** · 203 baked previews. Masters: 1.34 GB in the repo
  (`Phtotgraphy sphere assets/`, `Film Stills/`, `Films Posters/`, portrait).
- **Identity copy** (`src/data/personalIdentity.ts` = single source): About
  rewritten from the owner's verified CV — 4 dated roles, 2 qualifications,
  2 certificates, practice links to Zakia's Clock / The Birth Permit / Delusion
  of Negation. Professional title as supplied by the owner. Contact headline
  **“Let's shoot!”**; verified destinations only: email, Instagram, WhatsApp,
  Letterboxd (FilmFreeway/GitHub not rendered — no URLs supplied).
- **Contact Orbit:** four original inline-SVG app tiles (Gmail, Instagram,
  WhatsApp, Letterboxd) with hover / focus animation and a reduced-motion static state.
- **Film credits:** Zakia's Clock shows the verified attribution (Director
  Saoussen Tabia; DoPs Salim Bakhouch & Shams Safta; colour Salim Bakhouch;
  docu-fiction short). Delusion and Birth Permit keep the site-recorded credits.
- **Background:** single `Background.tsx` Optical Aperture, scroll-timeline CSS,
  static grain inside it; no canvas, no RAF.
- **Audio:** single `SoundEngine.ts` (one AudioContext, one master). Cursor voice
  is a low dust grain (the old 4 kHz whistle is gone). Mute + volume persist in
  `localStorage` (`cine-audio`, `cine-volume`).
- **Motion:** `src/motion.ts` tokens (`dur`, `ease`, `distance`, `stagger`) +
  `motionDuration()`; `utils/transition.ts` applies surface changes synchronously
  (`flushSync`) — View Transitions API deliberately retired (race conditions).
- **Orientation / views:** `data-layout` and `data-orientation` on `<html>` from
  `useDeviceLayout` + the `index.html` bootstrap; rotation re-evaluated on
  resize, `orientationchange`, `visualViewport`, the portrait media query and
  `screen.orientation`; CSS orientation layer at the end of `src/index.css`.
- **Image delivery** (`utils/media.ts`): single resolver + single scheduler —
  baked preview as instant base layer in every viewer; `critical` exclusive →
  `adjacent` ≤ 2 → `normal` → `speculative`; adaptive budget from
  `navigator.connection` / `deviceMemory`; decode-readiness; generation-scoped
  speculation; parallel byte-range assembly for the opened master (2–4 ranges →
  Blob, display only); failures never cached, retried. `<html data-predictive="off">`
  disables speculation only (A/B diagnostics).
- **Photography archive UX:** Previous/Next album controls, “Album nn / 16”
  indicator, mobile rail scrolls the active chip into view.

---

## 5. PROTECTED ELEMENTS — DO NOT BREAK

- Original photographs, stills, posters and the portrait are **immutable**: no
  crop, resize, recompress, recolor, filter, retouch, regenerate, or derivative
  WebP/AVIF files. Do not add image files at all; only the original URLs are fetched.
- Manifests, previews, IDs, ordering and album relationships stay byte-identical.
- One audio engine, one background system, one motion token file, single-file
  `dist/index.html`.
- Keep the sphere geometry, the three ribbons, the archive structure and the
  rejected-direction list in `docs/PHASE-07-IDENTITY.md`.
- Preserve keyboard, focus, Escape, scroll restoration, reduced-motion and
  mobile fallbacks. Unmounted legacy components stay unmounted.
- Never invent credits, awards, links, emails, locations or credentials.

---

## 6. OPEN OWNER INPUTS

1. FilmFreeway URL; GitHub profile decision (owner only has the repo); personal
   website; direct *Delusion of Negation* screening link.
2. Confirm the Delusion / Birth Permit credits may be presented as biography
   (Zakia's Clock is verified).
3. Press / representation contacts; confirm the WhatsApp number should be public.
4. Canonical/SEO domain choice: currently the Arena URL; a deed.page domain is a
   three-line change in `index.html` once the owner decides.
5. Second-language edition (content is already centralised in one data file).
6. Formal approval of the identity copy (`docs/PHASE-07-IDENTITY.md` §5).

---

## 7. KNOWN LIMITATIONS

- Not tested: physical iOS/Android, real device rotation, screen readers, CPU
  throttling, audio audition. Safari/Firefox network hints fall back to the
  default budget.
- A 5–10 MB untouched master still needs its transfer time on a slow link; the
  delivery system only removes waiting and contention around it.
- The sphere's 1.05 s ring hand-off before the viewer opens is by design.
- Build hash stability depends on `@source not` exclusions in `src/index.css`
  (added 30 Dec). Re-check the hash after dependency changes.

---

## 8. DOCUMENTATION MAP

| File | Purpose |
|---|---|
| `HANDOFF.md` | this master contract |
| `CONTINUATION.md` | paste-ready next-agent brief |
| `docs/HANDOVER-STATUS.md` | one-page snapshot: exists / verified / blocked |
| `docs/PROJECT-STATE.md` | verified state table |
| `docs/ARCHITECTURE.md` | code architecture incl. delivery + orientation layers |
| `docs/DEPLOYMENT.md` | URLs, blockers, exact sync/publish procedure |
| `docs/QA-CHECKLIST.md` | release gates + last verified run |
| `docs/CHANGELOG.md` | dated history of every phase |
| `docs/PHASE-00-RECONCILIATION.md` | audit + prioritised roadmap |
| `docs/PHASE-07-IDENTITY.md` | identity audit, copy deck, contact design |
| `docs/evidence/` | 26 before/after + viewport screenshots |
| `exports/` | sync bundle + apply instructions |
