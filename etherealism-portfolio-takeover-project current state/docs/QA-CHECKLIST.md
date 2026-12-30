# QA CHECKLIST — STAGE 1 BASELINE RECOVERY / STAGE 2 DEFERRED

## Stage 1 — next AI's first assignment

- [ ] Fetch latest `main`; record commit SHA and working tree state.
- [ ] Verify current app root and inspect all source/config/lockfiles/manifests.
- [ ] Inventory original media references and repository-root master directories; do not modify them.
- [ ] Install dependencies from lockfile; record runtime/tool versions.
- [ ] Run `npx tsc --noEmit`; save output and exit code.
- [ ] Run `npm run build`; record output file count, size and SHA-256.
- [ ] Run the local application and compare against https://etherealism.deed.page/.
- [ ] Verify hero, sphere, albums, filmography, film details/stills, About, Contact, audio, background, navigation and transitions.
- [ ] Verify keyboard/focus/Escape/scroll and responsive desktop/tablet/mobile portrait+landscape.
- [ ] Capture screenshots and console/runtime/network evidence.
- [ ] Document local-vs-live differences, environment dependencies, known issues and unverified areas.
- [ ] Provide reproducible launch instructions and request owner acceptance.

### Stage 1 prohibited actions

- [ ] Do not fix image loading or quality.
- [ ] Do not alter media resolver, image components, manifests, preview mapping, image URLs, CDN or hosting for image delivery.
- [ ] Do not create image derivatives or modify original masters.
- [ ] Do not redesign, refactor, upgrade dependencies or add features.
- [ ] Do not deploy.

## Stage 2 — later image repair agent (not part of Stage 1)

After baseline accepted:
- [ ] Identify exact master for representative sphere, album, film still and full-view images.
- [ ] Capture actual browser request URL, redirects, status/headers, content type, transfer size, cache state and initiator.
- [ ] Compare delivered natural dimensions and visual fidelity to master.
- [ ] Determine preview substitution, wrong mapping, CDN transform, stale cache, range assembly or other proven cause.
- [ ] Verify full-view original mapping, repeat-open request reuse, cold/warm cache, slower network, rapid navigation.
- [ ] Implement smallest proven fix; preserve masters.
- [ ] Re-run all Stage 1 regression checks and obtain owner approval before deployment.

## Historical baseline

Prior records: typecheck clean, build passed, one `dist/index.html`, 2,485,270 bytes, SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`. Historical only; Stage 1 must reproduce.


## Historical baseline (30 Dec 2026 project records)

Prior records report:
- `npx tsc --noEmit` clean; `npm run build` pass; exactly one `dist/index.html`.
- 2,485,270 bytes; SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`.
- Chromium viewport checks, 36 sphere cards, 122 frames, no recorded console errors/overflow in the tested set.
- Prior image A/B tests showed faster selected navigation paths with predictive loading and priority scheduling.

These are historical recorded results. Re-run relevant checks in the current checkout. They do not establish that all original images are delivered at original quality.

## P0 — image quality and original delivery (OPEN)

Owner reports low-resolution-looking images and prolonged full-view waits. Root cause not yet proven; no fix accepted.

### Required tests
- [ ] Select representative images from photography sphere, photography albums, film stills and full-view.
- [ ] Identify each repository master by stable ID/path, format, dimensions, byte size and SHA-256.
- [ ] Capture exact browser request URL, redirects, response status/headers, content type, transfer size, cache state and initiator.
- [ ] Record delivered `naturalWidth` / `naturalHeight` and compare visual fidelity to master.
- [ ] Identify whether the rendered image is preview, derivative, transformed CDN response, stale cache, wrong manifest target or original.
- [ ] Verify full-view mode resolves the selected image's correct master.
- [ ] Verify repeated open/close and navigation reuse valid cached resources without unnecessary duplicate requests.
- [ ] Inspect byte-range assembly response completeness and Blob reuse/fallback.
- [ ] Test cold cache, warm cache, normal network, slower network, album switching and rapid next/previous.
- [ ] Verify failed original requests never get misreported as successful master loads.
- [ ] Confirm original masters and manifests remain unchanged.

### Acceptance criteria
- [ ] Correct master identity for all tested items.
- [ ] No unintended low-resolution substitution.
- [ ] Delivered dimensions and visual fidelity match the intended original.
- [ ] Full-view displays the correct original.
- [ ] Reopening does not cause avoidable duplicate downloads.
- [ ] No stale image/race during rapid navigation or album switching.
- [ ] No regression to design, interaction, accessibility or responsive layout.

## General release checks
- [ ] `npm ci`
- [ ] `npx tsc --noEmit`
- [ ] `npm run build`; `dist/` contains only `index.html`; record byte size and SHA-256
- [ ] Existing 36 sphere cards, 3 ribbons, 122 film frames and archive structure intact
- [ ] Keyboard, focus, Escape, scroll restoration and reduced-motion behaviour intact
- [ ] One audio engine, one background system, single-file build contract intact
- [ ] Documentation and changelog match actual source and test results

## Not verified / do not claim without testing

Physical iOS/Android behaviour, real device rotation, screen readers, CPU-throttled interaction timing, audio audition, Safari/Firefox network hints, and any new production image-delivery result.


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
