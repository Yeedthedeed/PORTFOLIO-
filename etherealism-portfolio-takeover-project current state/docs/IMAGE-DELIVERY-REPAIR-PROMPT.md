# ETHEREALISM — IMAGE ORIGINAL-FIDELITY & DELIVERY REPAIR
## Stage 2 assignment · Execute only after Stage 1 baseline recovery is owner-accepted

You are the second AI taking over this project. The first AI's assignment was to recover and verify the complete current functioning website. **Do not start this task until the owner confirms that baseline recovery is complete and accepted.**

### Project references
- Repository: https://github.com/Yeedthedeed/PORTFOLIO-
- Current app root: `etherealism-portfolio-takeover-project current state/`
- Owner-supplied current website: https://etherealism.deed.page/
- Start from the exact commit and working baseline recorded in the owner's accepted Stage 1 recovery report. Do not assume the branch head or build is unchanged; fetch latest `main`, inspect changes since the accepted baseline and preserve newer work.

---

## 1. Your mission

Permanently identify and correct the recurring image-delivery problem without degrading, altering or replacing the original photographs and film stills.

The owner reports two persistent symptoms:

1. Some images appear visibly low-resolution instead of displaying the intended original.
2. When an image is selected in a photography album or opened in full view, the original can take too long to load.

The owner suspects that images may be compressed, replaced with low-resolution derivatives, or regenerated as smaller replicas. **These are hypotheses, not established facts. Do not assume compression or derivative substitution is the cause.**

Your responsibility is to establish the exact cause from source inspection, repository masters, browser requests/responses and decoded image output; then implement the smallest reliable correction and prove that it works.

This is a final-stage stabilisation task, not a redesign.

## 2. Non-negotiable asset protection

The repository-root media folders contain the original master photographs, film stills, posters and other media. Treat every master as immutable.

You must not:
- crop, resize, recompress, recolour, filter, retouch, regenerate, convert, rename, move, overwrite or delete an original master;
- create duplicate low-resolution or high-resolution master replicas;
- replace originals with thumbnails, previews or generated derivatives;
- change original file formats or image quality;
- create WebP, AVIF or other derivative files unless the owner separately approves a specific derivative strategy after seeing the evidence and trade-offs;
- modify album membership, image order, stable IDs or film/photography relationships as a shortcut;
- introduce a third-party image CDN/service or change hosting configuration without explicit approval.

A temporary preview may be used for progressive display only if the existing design intentionally supports it, but it must never be mistaken for a successfully loaded original. The final selected/full-view state must resolve to the correct original master.

## 3. Stage 0 — establish the accepted baseline

Before changing code:

1. Read the Stage 1 recovery report and confirm owner acceptance.
2. Fetch the latest repository state and record the current commit SHA and working tree.
3. Re-run the accepted install/build/typecheck commands if necessary.
4. Capture the current behaviour and relevant screenshots.
5. Identify any changes made after Stage 1 and preserve them.
6. Record the existing known limitations and the exact browser/device/network environment used.

If Stage 1 acceptance evidence is missing, ask the owner for it. Do not silently reconstruct a different baseline and proceed.

## 4. Stage 1 — forensic investigation before implementation

Inspect the complete image pipeline and every call site. Begin with, but do not limit yourself to:

- `src/utils/media.ts` — resolver, host selection, scheduler, priorities, deduplication, cache, retries, byte-range assembly and Blob lifecycle.
- `src/components/AlbumOriginal.tsx` — album tiles, preview layers, original source and loading/error states.
- `src/components/MediaImage.tsx` — shared image rendering and fallback behaviour.
- `src/components/PhotographyGallery.tsx` and `src/components/ScrollSphere.tsx` — photography archive and sphere.
- `src/components/FilmographyGallery.tsx`, `src/components/FilmStillsShowcase.tsx`, `src/components/FilmDetail.tsx`, `src/components/FilmSpiral.tsx` — film stills and full-view paths.
- `src/data/photographyManifest.ts`, `src/data/filmStills.ts`, `src/data/birthPermit.ts` and all preview/asset mapping modules.
- Repository-root original media directories and all relevant build/deployment configuration.

Trace each representative image end-to-end:

`master file → stable ID → manifest entry → preview/original mapping → URL resolver → host/CDN → request scheduler → browser request → response bytes → cache/Blob → image decode → rendered component`.

### 4.1 Build a master-to-browser evidence matrix

Select representative images from all important paths:
- photography sphere;
- photography album grid;
- selected album image;
- full-view/lightbox/original view;
- filmography card/still;
- film-stills gallery or film detail;
- any responsive/mobile variant.

For each sample, record:

**Repository master**
- stable image ID and manifest entry;
- exact repository path;
- file format/MIME type;
- pixel dimensions;
- byte size;
- SHA-256;
- any existing intentional preview relationship.

**Browser-delivered resource**
- exact requested URL;
- redirect chain and final URL;
- request initiator and priority;
- status code and response headers;
- content type and content length where available;
- transferred bytes/resource size;
- cache source/state (memory cache, disk cache, service worker, CDN or network);
- decoded `naturalWidth` and `naturalHeight`;
- whether the browser rendered the preview or original at each stage;
- repeat-request count when opening, closing, navigating and reopening.

**Fidelity**
- compare decoded delivered pixels to the exact master, accounting for legitimate browser colour-management differences;
- determine whether the delivered resource is the exact original, an intentional preview, an unintended derivative, a transformed response, a stale file or a different image mapping;
- do not use filename similarity alone as proof of identity.

A hash match is strong proof of byte identity. If transport encoding or host behaviour changes bytes, use dimensions, decoded-pixel comparison and a documented explanation; do not claim exact identity without evidence.

### 4.2 Investigate these failure classes explicitly

Do not assume all failures have one cause. Test each possibility:

1. **Wrong manifest mapping:** stable ID points to a preview, obsolete URL, incorrect path or wrong album item.
2. **Preview state leak:** preview is never replaced, original failure leaves preview displayed as though it were final, or a component incorrectly marks preview load as original success.
3. **Host/CDN transformation:** URL parameters, automatic format negotiation, responsive image service or host defaults deliver a smaller rendition.
4. **Stale or poisoned cache:** cache key omits relevant dimensions/variants, same URL is reused for different content, immutable caching is applied to mutable URLs, or service worker returns an obsolete response.
5. **Range assembly defects:** byte ranges are incomplete, overlapping, missing or incorrectly ordered; Content-Range/Content-Length are mishandled; Blob is truncated or assembled from different objects.
6. **Scheduler defects:** request priority inversion, starvation, duplicate requests, concurrency saturation, cancelled requests not released, stale queue entries or incorrect deduplication keys.
7. **Decode/render state defects:** UI swaps to preview after original has decoded, stale component state displays a previous image, image decode failure is hidden, or a fallback silently downgrades quality.
8. **URL/host instability:** signed URL expiry, redirect variation, CORS/credentials mismatch, inconsistent cache mode or different fetch and image-element request modes.
9. **Transfer bottleneck:** the correct original is requested but host/network transfer is genuinely slow; identify measured cause before attempting optimisation.
10. **Memory pressure:** too many large images are decoded or retained, causing eviction/redecode or delayed rendering.

Provide evidence for each relevant finding and mark unobserved hypotheses as unproven.

## 5. Stage 2 — design the correction

Only after root cause is established, propose the smallest correction that preserves the accepted baseline.

The correction should ensure:

- the correct original is mapped to every selected image;
- previews are explicitly treated as previews and cannot satisfy the original-loaded state;
- full-view requests the selected image's true original;
- the original is reused once fetched and decoded, wherever safe;
- duplicate requests are prevented without accidentally reusing a different image;
- obsolete speculative requests are cancelled or deprioritised when the user changes albums;
- failures are visible and recoverable rather than silently downgraded;
- request concurrency and decoded-memory use remain bounded;
- existing album order, sphere geometry, film ribbons, interactions and page performance remain intact.

### 5.1 Browser-native delivery principles

Prefer the simplest browser-native mechanisms compatible with the existing architecture:

- Use a single canonical original URL per master wherever the host supports it.
- Use real `img` elements for content images; preserve explicit dimensions/aspect ratio to prevent layout shift.
- Use native `loading="lazy"` for genuinely offscreen images where appropriate; do not lazy-load the image currently needed for immediate display.
- Use `fetchpriority` only as a prioritisation hint and test actual browser behaviour.
- Use `HTMLImageElement.decode()` to know when the same image resource is decoded; avoid marking a preview as original-ready.
- For adjacent-image prediction, consider a bounded `Image()` preload queue using the exact same canonical URL and compatible request settings, then reuse the same resource through the browser cache. Verify this with the Network panel rather than assuming reuse.
- Avoid issuing both a custom `fetch()` and a separate `img.src` request for the same resource unless there is a measured reason and reuse is proven. Different CORS, credentials, cache or request modes can defeat cache reuse.
- Use `rel="preload"` only for resources needed by the current navigation; it is not a generic substitute for future album-item prefetching. Use low-priority prefetch for future navigation only where appropriate.
- Limit speculative preloads to a small direction-aware window, normally the next 1–2 items and optionally the previous item. Tune from measurements.
- Cancel/deprioritise obsolete work when album selection changes. Never allow a stale response to overwrite the current selection.
- Bound concurrent downloads and decoded image memory. Do not decode an entire large album at once.
- Ensure cache keys include the true image identity and any meaningful variant. Never allow preview and original responses to collide.
- Avoid unnecessary Blob URLs. If Blob assembly remains necessary, verify complete bytes, object identity, cleanup/revocation timing and memory behaviour.
- Do not assume browser cache behaviour; measure the actual repeated requests.

These are candidate techniques, not an instruction to add every mechanism. Keep the architecture simple and retain only mechanisms that demonstrably solve the diagnosed cause.

## 6. Performance and user-experience targets

Measure the following before and after, under the same conditions:

- time from album selection to first visible correct image;
- time from selecting an image to full-resolution original being decoded and displayed;
- original request start-to-response completion;
- decode completion time;
- number of requests and transferred bytes per image;
- repeated-open cache reuse;
- time to first image after switching albums;
- impact on initial page load and unrelated interactions;
- peak number of in-flight requests and decoded images, where measurable.

Test:
- cold cache and warm cache;
- fast and throttled/slow network;
- desktop and mobile viewport;
- opening first, middle and last album items;
- rapid next/previous navigation;
- switching albums while requests are pending;
- closing and reopening the same image;
- failed request, timeout and retry;
- browser reload and direct route refresh.

Do not invent targets or report unmeasured improvements. Establish a baseline first, then set realistic acceptance thresholds with the owner.

## 7. WebP / AVIF / compression policy

Do not begin by converting files. WebP/AVIF delivery can require separately encoded derivatives or host-side transformations, both of which can complicate the original-preservation requirement.

First determine whether the current host serves the original bytes or transforms them automatically. If the host is transforming the images, investigate whether a setting or URL path can request the unmodified original. Prefer that over generating derivatives.

If you believe an alternate format is necessary:
1. document why native original delivery cannot meet the requirement;
2. quantify expected performance benefit and quality trade-offs;
3. explain where derivatives would live and how they would map to originals;
4. guarantee that original masters remain untouched and are always available;
5. obtain explicit owner approval before creating any derivative or enabling automatic transformations.

Do not present a smaller file as an original-quality fix unless its fidelity and dimensions have been proven equivalent for the intended use.

## 8. Implementation safeguards

- Make a small, isolated change with clear reasoning.
- Do not rewrite the entire media engine unless the evidence proves it necessary.
- Preserve stable IDs, URLs where valid, manifests, album order, collection structure and image relationships.
- Preserve the existing visual design, motion, navigation, audio, background and single-file build.
- Add robust loading/error states without changing the design language.
- Avoid new dependencies unless essential and approved.
- Do not commit credentials, tokens, signed URLs or private user data.
- Do not deploy or alter production hosting without explicit owner approval.

Before editing, provide the owner a concise root-cause report and proposed correction. If the cause is ambiguous or the proposed change risks original media, stop and ask.

## 9. Verification and acceptance gate

The repair is not complete until all applicable checks pass:

### Original identity and quality
- [ ] Every tested stable ID maps to the intended repository master.
- [ ] No unintended preview/derivative is displayed as the final original.
- [ ] Delivered dimensions match the intended master dimensions for original/full-view display.
- [ ] Delivered visual fidelity is verified against the master.
- [ ] Original master files and their hashes are unchanged.

### Loading and reuse
- [ ] Correct image appears promptly in the expected view.
- [ ] Full-view displays the selected image's true original.
- [ ] Original decode state is distinct from preview decode state.
- [ ] Reopening a previously loaded image reuses a valid resource where browser cache permits.
- [ ] No avoidable duplicate requests.
- [ ] No stale image appears after fast navigation or album switching.
- [ ] Failed original requests are not reported as successful original loads.
- [ ] Request concurrency and memory remain bounded.

### Regression
- [ ] Sphere and album interactions remain intact.
- [ ] Film stills and full-view paths remain intact.
- [ ] Album order, manifests, IDs and relationships are unchanged.
- [ ] Desktop/tablet/mobile layouts remain correct.
- [ ] Keyboard, focus, Escape and scroll restoration remain correct.
- [ ] Audio/background systems and motion remain intact.
- [ ] No new console errors or broken asset requests.
- [ ] `npx tsc --noEmit` passes.
- [ ] `npm run build` passes and preserves the one-file `dist/index.html` contract.
- [ ] Record final build size and SHA-256.

## 10. Documentation and delivery

Update the current folder's:
- `README.md`
- `HANDOFF.md`
- `CONTINUATION.md`
- `docs/HANDOVER-STATUS.md`
- `docs/PROJECT-STATE.md`
- `docs/ARCHITECTURE.md` (only if architecture actually changed)
- `docs/QA-CHECKLIST.md`
- `docs/CHANGELOG.md`
- `docs/DEPLOYMENT.md` (only if deployment facts changed)
- a dedicated image-delivery root-cause and verification report.

Keep repository-root README/HANDOFF pointers accurate. Clearly distinguish the pre-fix baseline, code-inspected cause, local verification and production verification. Record exact commit SHA, files changed, test evidence, before/after metrics, remaining limitations and rollback instructions.

Do not deploy unless the owner explicitly authorises it after reviewing the evidence.

## 11. Final report format

1. **Root cause:** concise explanation with evidence.
2. **Affected paths:** components, manifests, hosts and request paths.
3. **Correction:** exact files and logic changed.
4. **Original protection:** proof masters and manifests remain intact.
5. **Before/after results:** measured timings, dimensions, transfer bytes, request counts and cache reuse.
6. **QA:** tests, devices/viewports, network conditions, build/hash.
7. **Known limitations:** anything not tested or not resolved.
8. **GitHub:** commit SHA and links.
9. **Deployment:** explicitly state not deployed unless owner authorised and it was verified.

The definition of success is not merely faster image display. It is **the correct original image, at its intended original resolution and fidelity, reliably available in the appropriate view, with no damage to the existing finished website or original assets.**
