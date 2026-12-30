# QA CHECKLIST — RELEASE GATES & LAST VERIFIED RUN

## Deployed build — verified 30 Dec 2026 on the public URL
- **https://etherealism.deed.page/** HTTP 200 · 2,486,291 bytes as served (build 2,485,270 + 1,021-byte deed badge)
- Chromium 1440×900 / 390×844 / 844×390: title “ETHEREALISM — Salim Bakhouch · Filmmaker & Screenwriter”, canonical = self, 36 cards, 122 frames, 0 overflow, 0 console errors, 0 failed requests
- Live interactions: sphere viewer → `Silver / Shadow` (preview + master), archive 5 tiles, album step `Album 02 / 16`, still viewer `04 / 29` with master and Zakia attribution, About 4 roles + 3 links, Contact “Let's shoot!” + 4 orbit links
- Local rebuild = deployed bytes (deterministic; `unchanged: true` on re-publish)

## Handover snapshot — verified 30 Dec 2026 (Chromium 159, `npm run preview`)
- `npx tsc --noEmit` clean · `npm run build` pass · `dist/` = exactly `index.html`
- Output 2,485,270 bytes · SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`
- Two consecutive builds identical; a doc-text edit no longer changes the hash
- 7 viewports (1920×1080, 1440×900, 1024×768, 768×1024, 390×844, 360×800, 844×390):
  0 horizontal overflow · 0 console errors · 36 sphere cards · 122 frames · hero = viewport height
- About: 4 roles, 3 experience→film links, 4 qualifications entries; Contact: 4 orbit links, 4 app tiles, headline “Let's shoot!”; Zakia attribution line present
- Reduced motion: transitions 0 s, 36 cards, 4 orbit links
- Manifests byte-identical to GitHub; zero derivative image files

## Gate before any release claim
- [ ] `npx tsc --noEmit` clean
- [ ] `npm run build` → `dist/` holds only `index.html`; record size + SHA-256 here and in HANDOFF §1
- [ ] 0 console errors and 0 horizontal overflow at all seven viewports
- [ ] 36 sphere cards · 3 ribbons · 122 frames · 0 per-frame captions
- [ ] Archive: 81 photographs · 16 albums · 10 collections; Prev/Next album controls; “Album nn / 16”
- [ ] Film stills album opens; still viewer next/prev/Escape; Zakia attribution visible
- [ ] Every viewer shows the baked preview immediately; master replaces it; no layout shift
- [ ] `<html data-predictive="off">` disables speculation only
- [ ] Orientation: `data-orientation` matches the viewport after resize/orientationchange
- [ ] Reduced motion: static background, no orbit transforms, all content present
- [ ] Mute persists across reload; no AudioContext before the first gesture
- [ ] Manifests, previews, resolver schema and masters unchanged

## Not performed — do not claim
Physical iOS/Android and real rotation · screen readers · CPU-throttled
interaction timing · audio audition · Safari/Firefox network hints.
