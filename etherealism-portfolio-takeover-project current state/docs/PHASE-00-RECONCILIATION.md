# PHASE 00 + 01 — RECONCILIATION, STRATEGIC AUDIT & DEVELOPMENT BLUEPRINT

> **Superseded note (30 Dec 2026):** this is the dated audit record. Later phases
> implemented its roadmap; the site is now live at https://etherealism.deed.page/.
> For current state read `HANDOFF.md` and `docs/HANDOVER-STATUS.md`.
**Date:** 24 December 2026 · **Owner:** Salim Bakhouch · **Status:** audit
performed, source reconciled and fixed, documentation updated. **Push and
deployment blocked by missing credentials — see §A.4.**

---

## A. PROJECT RECONCILIATION

### A.1 Sources inspected
| Source | Finding |
|---|---|
| **Working website** `https://01a21e7f-b28e-7a14-aaef-c9eb810d445e.arena.site/` | HTTP 200. Arena wrapper page containing an iframe `?embed=true`. Rendered in Chromium: it is a **Phase 07 snapshot of this workspace** — the Communication Orbit and verified destinations are present, the old placeholder email is gone, but the title is still "Salim Bakhouch Portfolio Website" and the About rewrite / Zakia attribution / new metadata are absent. It is **one build behind** the latest source and must be republished by the platform. |
| **GitHub** `Yeedthedeed/PORTFOLIO-` | Cloned (sparse). `main` = `32205b59b38e351f11a0c793fd698dad628cd38b`, 27 Nov 2026. Root README/HANDOFF + authoritative folder `salim-bakhouch-portfolio- code _handoff Latest version/`. |
| **Earlier deployment** `etherealism-final.deed.page` | HTTP 200, 2,429,284 B. Built from the 27 Nov source (before Phase 07). Still has "Berlin/Lisbon"-era assets; superseded. |
| **This workspace** | 75 `src` files. **No git repo, no remote, no credentials.** A build from it is the actual latest source. |

### A.2 Application root and structure
- **This workspace:** app root = repository root (`.`): `index.html`,
  `src/`, `vite.config.ts`, `package.json`, `docs/`.
- **GitHub:** app root = `salim-bakhouch-portfolio- code _handoff Latest version/`.
  Repository root also holds `Film Stills/`, `Films Posters/`,
  `Phtotgraphy sphere assets/`, `Landing page profile pictuer - Copy/` (1.34 GB
  masters: 81 photographs, 122 stills, 4 posters) and a historical folder
  `Salim Bakhouch Portfolio code documents previous version/` (do not use).
- Build output: **one** `dist/index.html` (`vite-plugin-singlefile`).

### A.3 Exact difference between latest, GitHub and previous deployment
`src/` local vs GitHub `32205b59`: **55 identical · 18 modified · 2 added ·
  0 missing.**
- Added: `components/ContactOrbit.tsx`, `data/personalIdentity.ts`.
- Modified: `App.tsx`, `audio/SoundEngine.ts`, `components/{About, ArchiveLinks,
  FeaturedProject, FilmDetail, FilmographyGallery, FilmSections, Footer, HeroText,
  Loader, Nav, PhotographyGallery, ScrollSphere}.tsx`, `index.css`, `motion.ts`,
  `utils/media.ts`, `utils/transition.ts`.
- Not in repo but in this workspace: `docs/*` (this file, PROJECT-STATE,
  ARCHITECTURE, DEPLOYMENT, QA-CHECKLIST, CHANGELOG, PHASE-07-IDENTITY).
- **The old deployment is not the latest build; the repo is not the latest
  source.** The latest verifiable source is this workspace.

### A.4 Blockers (verified, not assumed)
| Attempt | Result |
|---|---|
| `git remote -v` / `git log` in workspace | "not a git repository" — no VCS metadata |
| `git push --dry-run origin HEAD:main` (from clone) | `fatal: could not read Username for 'https://github.com'` — no token/SSH |
| Deploy tooling | no Deed/Netlify/Vercel/Wrangler CLI, no deploy env vars, no `scripts/deploy.sh` in workspace |
| **Consequence** | GitHub sync and deed.page redeploy are **prepared, not executed**. No push, no publish, no new domain. |

### A.5 Documentation status
Reconciled in this workspace: `README.md`, `HANDOFF.md`, `CONTINUATION.md`,
`docs/{PROJECT-STATE,ARCHITECTURE,DEPLOYMENT,QA-CHECKLIST,CHANGELOG,
PHASE-07-IDENTITY,PHASE-00-RECONCILIATION}.md`. They must be copied into the
authoritative GitHub folder by whoever has push rights (HANDOFF §3, DEPLOYMENT).

### A.6 Verified public URL
**https://01a21e7f-b28e-7a14-aaef-c9eb810d445e.arena.site/** — the only URL
proven to serve the latest build. Evidence: `docs/evidence/` screenshots.

---

## B. PROFESSIONAL AUDIT

### B.1 Identity — FIXED in this phase
- Roles now match the owner's CV: **Director of Photography · Colourist ·
  Gaffer**, plus Screenwriter & Director and First Assistant Director in the
  CV block. "Filmmaker · DoP · Colourist · Visual Artist" descriptor replaced.
- Location: **Tunisia — available worldwide** everywhere (hero, nav, About).
- Qualifications use the owner's official wording: *Professional Master's
  Degree in Audiovisual and Film — Specialty: Image & Lighting, ESAC Gammarth,
  completed 2026*; *Licence en Photographie numérique, ISBAT, completed 2024*.

### B.2 About — REWRITTEN (FIXED)
Before: seven interpretive "movements" ("stay a moment longer", "attention,
not equipment", "a working notebook") plus a gear list. Judgment: too abstract,
repetitive, low information per word — exactly the defect the brief names.
After (live): headline *"I light the frame, make it move, and finish the
colour."*, one-sentence lede, two profile paragraphs, **Selected experience**
with four dated roles and duty bullets, **Education**, **Training &
certificates**, the four archive counts, and a closing line + Contact link.
No award, client, festival, commission or credit is claimed. Long, medium and
concise variants are kept in `ABOUT_VERSIONS`.

### B.3 Filmography and credits
| Film | Site credit | Verified attribution | Status |
|---|---|---|---|
| Delusion of Negation (29) | Director & Screenwriter | — | kept as recorded; owner not contradicted |
| Zakia's Clock (50) | DoP & Colourist | **Director: Saoussen Tabia. DoPs: Salim Bakhouch & Shams Safta. Colour: Salim Bakhouch. Docu-fiction short.** | **FIXED** — attribution line added to the chapter header |
| The Birth Permit (43) | First Assistant Director | Vimeo link exists | kept |

No screening history, festival, production company or award was invented.

### B.4 Certificates — ADDED to About
SAWA FILMS Professional Training Program in Cinema (La CinéFabrique ·
Démocr'art · ESAC Gammarth · IFT · Goethe-Institut, Tunis 2026) and MACAM
Art Mediation & Photography internship (Tunis 2023), with the MACAM work
described as photography workshops for children and exhibition support.

### B.5 Still-open professional inputs
FilmFreeway URL · GitHub profile decision · direct Delusion screening link ·
press/representation contacts · whether WhatsApp should be public · consent to
present the three film credits as biography.

---

## C. ARTISTIC AUDIT

**Successful, leave alone:** one blue world; Optical Aperture; silver/pearl
type; the single orange counterlight; 36-image golden-angle sphere; three
stacked ribbons on one blue field; archive clarity; type sizes (Fraunces /
Space Grotesk / JetBrains Mono); sphere card depth lighting; ribbon
edge-lighting; the archive dissolve timing.
**Fixed here:** hero captions wrapped to 3 lines at 1440 and carried an
unverified genre line; they are now a clean two-line lockup.
**Subjective (not defects), for owner decision:** the hero's Chinese characters
behind the brand mark are decorative and unexplained; portrait black fade could
be marginally lighter; ribbon scale could grow ~8 % on 1440; the Orbit icons
could gain a second idle "breathing" state (currently perfectly still, by
choice).

---

## D. TECHNICAL AUDIT

| Area | Finding | Severity |
|---|---|---|
| Build | `tsc` clean; `vite build` OK; one `dist/index.html` | OK |
| Dependencies | 7 runtime / 11 dev; no additions in this phase; GSAP installed but unused by live components | low (prune later) |
| Engines | one AudioContext (`SoundEngine.ts`), one background, one motion token file | OK |
| Metadata | canonical, `og:url`, JSON-LD pointed to an obsolete e0d2e5c9 slug | **FIXED** → verified arena URL; title/author/description updated |
| Rendering | still viewer showed "Still unavailable" when a master was blocked | **FIXED earlier**: baked preview base layer + master over it + Retry; resolver evicts failures |
| Surface transitions | View Transitions API caused open/close ordering races | **FIXED**: synchronous `flushSync` coordinator + generation guard + Escape net |
| Scroll | Lenis smooth scroll 1.2 s; spheres/ribbons pause off-screen and on hidden tab | OK — verify on device |
| Accessibility | keyboard focus 3 px outline on sphere cards, 1 px on orbit links; arrow keys per film; Escape layering; reduced motion collapses all tokens to 1 ms | mostly OK; no screen-reader pass |
| Responsiveness | 0 overflow at all seven viewports after changes | OK |
| Performance | sphere 36 DOM cards one RAF; ribbons one RAF each; images preview-first | not CPU-throttled |
| SEO | no `robots` or sitemap (single-file site); JSON-LD WebSite only | low |
| Media | resolver schema and masters untouched; 81/122 counts verified | OK |

---

## E. PRIORITISED ROADMAP

Format: **issue → file · evidence · why · solution · dependencies · risks · approval.**

### P0 — Critical
1. **GitHub is 20 files behind and deed.page is stale.**
   Files: `src/**` (HANDOFF §3), docs/. Evidence: tree diff; `git push` refused.
   Why: anyone cloning or deploying from GitHub ships the older site.
   Fix: apply HANDOFF §3, commit, verify remote tree; redeploy `dist/index.html`.
   Dep: owner token or owner action. Risk: overwriting newer remote work — pull
   first. **Approval: required.**
2. **No verified hosting identity for production.** Evidence: no deploy
   credentials. Fix: keep Arena preview until owner provides a deed.page token
   and the desired canonical domain. Dep: owner. **Approval: required.**

### P1 — High
3. **Film credits as biography are unconfirmed** (Delusion / Birth Permit
   roles). File: `personalIdentity.ts` (`OWNER_INPUT_SHEET`). Fix: owner
   confirms; then add attribution lines like Zakia's Clock. **Approval: owner.**
4. **Missing owner destinations** (FilmFreeway, GitHub intention, direct
   Delusion link, press/representation). Fix: add to `IDENTITY`/destinations;
   the orbit renders them automatically (one record each).
5. **No screen-reader pass; focus order inside the sphere not narrated.**
   Evidence: not tested. Fix: VoiceOver/NVDA run; add `aria-live` to the ring
   state if needed. Risk: low.
6. **FilmDetail Retry tested with masters blocked.** Already verified.

### P2 — Important
7. **GSAP installed, unused.** File: `package.json`, `App.tsx` (no import).
   Fix: remove when convenient; zero runtime effect.
8. **Hero portrait fade.** Subjective; owner decision only.
9. **Album discoverability on mobile** (16 albums in a left rail). Evidence:
   archive screenshots. Fix options: sticky album selector or chips. Risk: low.
10. **Performance measurement** (CPU-throttled). Not done; add Lighthouse run.
11. **`robots.txt` / sitemap** — optional for single-file static hosting.

### P3 — Optional
12. Orbit icon idle micro-motion (breathing once every ~9 s), only if the
    owner wants more life; respect reduced motion.
13. Larger ribbon scale on ≥1440.
14. Second-language edition: content is already structured in one data file.

**Recommended order:** P0.1 → P0.2 → P1.3/P1.4 (one owner reply) → P1.5 →
P2.9 → ad-hoc P2/P3.

---

## F. CONTINUATION HANDOVER

- **Exact files to sync (19):** see HANDOFF §3. **Docs to sync:** README,
  HANDOFF, CONTINUATION, `docs/*`.
- **Protected:** all `src/data/*` manifests & previews, `utils/media.ts` schema,
  `Audio` engine count, `Background.tsx`, `FilmSpiral.tsx`, all media under
  `Phtotgraphy sphere assets/`, `Film Stills/`, `Films Posters/`,
  `Landing page profile pictuer - Copy/`.
- **Commands:** `npm ci` → `npx tsc --noEmit` → `npm run build` (single file).
- **Restrictions:** no new dependencies, no second engines, no fabricated
  credits or URLs, no deployment without token + owner approval.
- **Evidence:** `docs/evidence/` (before/after, viewports, orbit, reduced motion).
