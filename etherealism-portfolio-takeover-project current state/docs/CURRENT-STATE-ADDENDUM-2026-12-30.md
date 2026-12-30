# ETHEREALISM — CURRENT-STATE ADDENDUM
## Handover sequencing correction · 30 December 2026

This addendum supersedes conflicting status statements in older documents. It establishes a two-stage takeover. **The first incoming AI must recover the current functioning website and must not fix the known image issue.** A subsequent AI may receive the image-repair assignment after the owner accepts the recovered baseline.

## 1. Repository and current website

- Repository: https://github.com/Yeedthedeed/PORTFOLIO-
- Branch: `main`.
- Current app and takeover folder: `etherealism-portfolio-takeover-project current state/`.
- Owner-supplied current website: https://etherealism.deed.page/
- The older `salim-bakhouch-portfolio- code _handoff Latest version/` and previous-version folder are historical snapshots.
- Original media masters remain in repository-root media folders and must remain immutable.

## 2. Stage 1 — first incoming AI: recover the complete current state

**Priority: P0 · FIRST TASK · BASELINE RECOVERY ONLY.**

The next AI's first assignment is to re-obtain and reproduce the website's current functioning state from the committed source. This includes source, dependencies, configuration, original media references, manifests, build, runtime, pages, content, interactions, responsive behaviour, and comparison with the owner-supplied live URL.

Required outcomes:
- fetch latest branch and record exact commit;
- inspect complete source, package lock, build config, manifests, asset references and documentation;
- install dependencies without casual upgrades;
- run typecheck/build and record actual results, output inventory, size and SHA-256;
- run locally and compare with live site;
- verify hero, photography sphere/archive/albums, filmography, stills, film details, About, Contact, audio, background, navigation, animations, keyboard/focus and responsive layouts;
- record screenshots, console/runtime errors, relevant network observations, environment requirements, asset inventory and local-vs-live differences;
- deliver a reproducible recovery report and wait for owner acceptance.

### Stage 1 must not fix the image problem

The known image-quality/original-delivery issue is **deliberately deferred**. During Stage 1:
- do not change `src/utils/media.ts`, image components, preview layers, image manifests, image URLs, CDN settings or host configuration to solve image loading;
- do not compress, resize, crop, recolour, convert, regenerate, rename, move, overwrite or duplicate original masters;
- do not generate WebP/AVIF derivatives;
- do not add preloading, caching, image services or other speculative optimisations;
- do not redesign, refactor or change unrelated content;
- do not deploy.

Record the reported problem as a known open issue only. If a narrowly scoped change is essential just to make the current committed version launch, document the blocker and ask for owner approval before modifying source.

## 3. Stage 2 — later AI: image-delivery repair

Only after Stage 1 recovery is complete and owner-accepted should a subsequent AI be assigned the image repair. That AI must use the recovered baseline, reproduce the defect, compare actual browser-delivered images against exact original master files, inspect network responses and cache/preview behaviour, identify the root cause, then implement the smallest proven correction.

Owner-reported symptoms:
- some images appear low-resolution instead of the intended originals;
- opening an album image or full-view original can take too long;
- compression, low-resolution derivative substitution or regenerated replicas are suspicions, not proven facts.

Do not state a root cause before evidence. Do not alter original masters or generate derivatives without explicit owner approval.

## 4. Historical implementation notes

The source has previously been described as containing a shared resolver/scheduler, priority tiers, preview layers, predictive preloading, decode readiness, caches, retries and byte-range assembly. These are historical implementation descriptions, not proof of correct original delivery. The Stage 1 agent should recover the existing state without altering this subsystem. The Stage 2 agent should investigate it after baseline acceptance.

## 5. Historical build and QA records

Earlier project records cite a one-file `dist/index.html` build, 2,485,270 bytes, SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`, and passing typecheck/build. Treat these as historical baselines; Stage 1 must independently reproduce them or document differences.

## 6. Release boundary

No deployment, domain/slug/canonical metadata change or hosting configuration update without explicit owner approval. Distinguish owner-reported, source-inspected, locally reproduced and production-verified facts.
