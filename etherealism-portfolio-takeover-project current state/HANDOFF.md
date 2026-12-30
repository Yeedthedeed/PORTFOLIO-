# ETHEREALISM — MASTER HANDOFF
## Two-stage takeover · 30 December 2026

**Repository:** https://github.com/Yeedthedeed/PORTFOLIO-  
**Branch:** `main`  
**Current app root:** `etherealism-portfolio-takeover-project current state/`  
**Owner-supplied current website:** https://etherealism.deed.page/

> Read `CONTINUATION.md` and `docs/CURRENT-STATE-ADDENDUM-2026-12-30.md` first. The critical instruction is sequencing: **Stage 1 recovers and verifies the exact current functioning website. Stage 2, performed by a later AI after owner acceptance, diagnoses and fixes the image-delivery issue.**

## 1. Source of truth

This folder is the current takeover snapshot, including the React/TypeScript/Vite app, configuration, docs and QA evidence. Original media masters remain in repository-root media folders. The older `salim-bakhouch-portfolio- code _handoff Latest version/` and previous-version folder are historical snapshots, not the starting point.

## 2. Stage 1 — FIRST TASK: reproduce the current functioning website

The next AI must NOT begin by fixing the reported image problem. Its first task is to re-obtain the exact current project state and make it reproducible.

Required sequence:
1. Fetch the latest `main`; record the exact commit SHA and verify the project folder.
2. Inspect the entire current application source, package/configuration files, manifests, media references, documentation and available repository-root original assets.
3. Install dependencies using the committed lockfile; do not casually upgrade packages.
4. Run typecheck and production build. Record command output, output file count, byte size and SHA-256.
5. Run the app locally and inspect the current owner-supplied website reference.
6. Reproduce the current experience: all routes/pages, hero, photography sphere, albums, filmography, film stills, film details, About, Contact, audio, background, navigation, animations, interactions, responsive states and keyboard/focus behaviour.
7. Compare local build with live reference and document any differences, missing resources, environment dependencies, runtime errors or incomplete reproduction.
8. Capture a baseline evidence set: desktop, tablet, mobile portrait/landscape; screenshots; console output; relevant network observations; build/typecheck logs; asset inventory; hashes of key source/config/master files.
9. Repair only omissions or environmental blockers that prevent reproducing the existing committed version. No redesign, optimisation, refactor, content change, new feature or speculative correction.
10. Produce a precise baseline recovery report and request owner acceptance before Stage 2.

### Explicit Stage 1 exclusions

- Do not fix, optimise, refactor, replace or experiment with the image-delivery pipeline.
- Do not alter `src/utils/media.ts`, image components, manifests, preview mappings, original media or CDN/host configuration for the purpose of resolving the known image issue.
- Do not generate WebP/AVIF derivatives, compress images, alter originals or add image services.
- Do not redesign, polish, rewrite copy, change credits or introduce features.
- Do not deploy or change hosting settings.
- Do not label the known image issue as fixed. Record it as a deferred known issue.

If a code change is strictly required to make the current committed version run in the recovery environment, explain the reason, isolate it, document it and obtain approval before broadening scope.

## 3. Stage 2 — deferred image-delivery repair

Only after the owner accepts the recovered baseline should a subsequent AI receive the separate **ETHEREALISM — Image Original Fidelity & Delivery Repair** prompt. That later AI must diagnose the recurring low-resolution display / slow full-view original issue using browser network evidence and master-file comparisons. It must work against the accepted baseline, not an unverified or partially reconstructed version.

The owner-reported symptoms are not a proven root cause. Possible causes include preview substitution, wrong manifest mapping, transformed CDN delivery, stale cache, range assembly or request scheduling. Do not assume which one is responsible.

## 4. Current website reference

Owner supplied https://etherealism.deed.page/ as the current working portfolio on 30 December 2026. Older Deed/Arena URLs are historical unless the owner explicitly changes the reference. Earlier docs record publication and QA, but the next AI must independently compare the current live reference with the committed app.

## 5. Existing architecture and invariants

The project includes a deep-blue environment, silver/pearl type, restrained orange counterlight, Optical Aperture, photography sphere, film ribbons, photography and film archives, About/Contact, one global audio engine, one background system, motion tokens and a single-file build.

Preserve all content, original masters, manifests, IDs, URLs, order, album relationships, sphere/ribbon geometry, credits, interaction and architecture. No changes to original master media under any circumstances.

## 6. Historical build baseline

Prior records report `npx tsc --noEmit` clean and `npm run build` passing; exactly one `dist/index.html`, 2,485,270 bytes, SHA-256 `b68154aa70ae03c6dbaed71875ff3b49b72088f3e8d9d4b404fdc26b904ca1fb`. These are historical values. Stage 1 must reproduce and record actual results.

## 7. Release boundary

No deployment, slug/domain/canonical metadata change or hosting modification without explicit owner approval. Never claim tests, source recovery, commits or deployment that did not happen.


## Deferred Stage 2 prompt

The later AI must use [`docs/IMAGE-DELIVERY-REPAIR-PROMPT.md`](./docs/IMAGE-DELIVERY-REPAIR-PROMPT.md) only after Stage 1 baseline recovery has been completed and accepted by the owner. Do not execute that prompt as part of the initial takeover.
