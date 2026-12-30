# PROJECT STATE — HANDOVER SNAPSHOT

**Snapshot:** 30 December 2026. **Authoritative source:** this workspace.
**GitHub:** `Yeedthedeed/PORTFOLIO-` · `main` @ `c1f0e4740b224cde2b9a638c9bbbb4ef39c8bde4` (behind this workspace).

| Field | Verified value |
|---|---|
| Typecheck | `npx tsc --noEmit` clean |
| Build | `npm run build` pass · `dist/` holds only `index.html` |
| Output | **2,485,270 bytes** · SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb` |
| Determinism | identical across consecutive builds; doc edits no longer alter the hash (`@source not` in `src/index.css`) |
| GitHub delta (src) | 73 remote files · 49 identical · 24 modified · 2 added (`ContactOrbit.tsx`, `personalIdentity.ts`) · 0 missing |
| Runtime dependencies | clsx 2.1.1 · framer-motion ^12.43.0 · lenis ^1.3.28 · react 19.2.6 · react-dom 19.2.6 · tailwind-merge 3.4.0 |
| Dev dependencies | vite 7.3.7 · typescript 5.9.3 · tailwindcss 4.1.17 · @tailwindcss/vite · @vitejs/plugin-react 5.1.1 · vite-plugin-singlefile 2.3.0 · playwright ^1.65.1 · sharp ^0.35.5 · @types/* |
| Content | 81 photographs · 16 albums · 10 collections · 4 nested · 36 sphere · 122 stills (29/50/43) · 203 previews |
| Masters in repo | 1.34 GB (81 photos, 122 stills, 4 posters) — untouched |
| Canonical / og:url / JSON-LD | https://etherealism.deed.page/ |
| **Live public URL** | **https://etherealism.deed.page/** — published 30 Dec 2026 (deed.page free plan, permanent, v1) |
| Other URLs | etherealism-final.deed.page = 27 Nov build (untouched) · Arena preview = older snapshot |
| Credentials in sandbox | deed.page update token at `~/.config/deed-page/token`; **no GitHub token** → cannot push |
| Evidence | `docs/evidence/` (26 screenshots); `exports/etherealism-sync-phase-00-01.tar.gz` |

## Approved direction in force
One blue world · silver/pearl type · one restrained orange counterlight · Optical
Aperture at z-index 0 with static grain inside it · Fraunces / Space Grotesk /
JetBrains Mono at authored sizes · 36-image golden-angle sphere · three stacked
ribbons on one blue field. No centre glow, cursor light, starfield, particle
field or second background system.

## What this snapshot added beyond the last public snapshot
Owner revision (title, About bio, experience→film links, “Latest projects” hero
note, “Let's shoot!”, app-logo orbit icons, marquee disciplines) · orientation and
device-view layer · album discoverability controls · GSAP removed · image delivery
scheduler + predictive preloading + instant previews + parallel range assembly ·
Tailwind doc-scan exclusion for deterministic builds · full handover docs.

## Deployment record (30 Dec 2026)
Live at **https://etherealism.deed.page/** (deed.page slug `etherealism`, v1, permanent,
free plan). Served 2,486,291 bytes = 2,485,270-byte build + 1,021-byte deed.page badge
(only difference). Update with `./scripts/deploy.sh etherealism` (token in
`~/.config/deed-page/token`). Verified in Chromium: canonical = self, 36 cards,
122 frames, 0 errors, viewers work.

## Next actions
`HANDOFF.md` §2: update the live site after any change; sync the bundle to GitHub
(owner token still required); claim the new site with the one-time claim link.
