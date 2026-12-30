# CONTINUATION — NEXT MODEL / AGENT
## ETHEREALISM · 30 December 2026 · TWO-STAGE SEQUENCE

You are taking over **ETHEREALISM — Salim Bakhouch Portfolio**, a project already in its final stages.

**Repository:** https://github.com/Yeedthedeed/PORTFOLIO-  
**Branch:** `main`  
**Current app root:** `etherealism-portfolio-takeover-project current state/`  
**Current live reference supplied by owner:** https://etherealism.deed.page/

## Your FIRST task is NOT to fix the image issue

Your first task is to **re-obtain, run, inspect, and document the entire current functioning website exactly as it exists now**. The known image issue is deliberately deferred until the current baseline is recovered and accepted by the owner.

### Read in this order

1. `HANDOFF.md`
2. `docs/CURRENT-STATE-ADDENDUM-2026-12-30.md`
3. `docs/HANDOVER-STATUS.md`
4. `docs/PROJECT-STATE.md`
5. `docs/ARCHITECTURE.md`
6. `docs/DEPLOYMENT.md`
7. `docs/QA-CHECKLIST.md`
8. `docs/CHANGELOG.md`

## STAGE 1 — COMPLETE CURRENT-STATE RECOVERY (your assignment)

### A. Recover the actual source state
- Fetch latest `main`; record commit SHA and working tree status.
- Confirm this folder is the actual app root.
- Inspect all source files, package manifests/lockfile, Vite/TypeScript/build configuration, environment requirements, asset references, data manifests and project documentation.
- Verify the repository-root original media folders and their relationship to the current source. Do not modify or duplicate masters.
- Do not rely solely on old handoff summaries; verify claims against actual source.

### B. Rebuild and run the current version
- Install dependencies using the committed lockfile; do not upgrade packages.
- Run `npx tsc --noEmit` and `npm run build`.
- Record full relevant output, exit codes, output file count, file sizes and SHA-256.
- Run the local application with the intended production preview and development server as useful.
- Identify environment variables, host dependencies, external URLs or platform behaviours needed for faithful reproduction. Never expose secrets.

### C. Re-obtain the entire functioning website
Compare the local current build with https://etherealism.deed.page/ and verify the complete experience, not just the landing page:
- initial loader/hero and navigation;
- photography sphere, all sphere entries and transition behaviour;
- photography archive, album listings, album contents, selection and full-view behaviour as currently implemented;
- filmography, film cards, film details, film stills, film ribbons/spiral and attribution;
- About and Contact;
- sound controls and audio behaviour;
- background, animation and transitions;
- scroll, modal/viewer open-close, Escape, focus and keyboard behaviour;
- desktop, tablet, mobile portrait and landscape layouts;
- route refresh, direct navigation, external links and error/fallback states.

The purpose is to recover the current state, including known imperfections—not to silently correct them. If the local version differs from the live site, determine whether the difference is source, build, environment, cache, deployment or external-host behaviour. Record evidence.

### D. Establish a reproducible baseline
Deliver:
1. exact Git commit and source folder;
2. environment/runtime/dependency versions;
3. install, typecheck, build and run commands with results;
4. build output inventory, size and SHA-256;
5. route/page/feature inventory;
6. responsive screenshot evidence;
7. console/runtime errors and relevant network failures;
8. media manifest and original-asset inventory (without editing assets);
9. local-vs-live comparison table;
10. known issues and unverified areas;
11. exact steps for another AI to launch the recovered project.

### E. Stage 1 boundaries — STRICT
During recovery, do not:
- fix or optimise image loading;
- alter `src/utils/media.ts`, image components, manifests, previews, CDN or hosting configuration to address image delivery;
- change image quality, source resolution, file formats or asset URLs;
- create WebP/AVIF or other derivatives;
- modify original master files;
- redesign, refactor, rewrite copy, change credits or add features;
- deploy or publish.

You may make a narrowly scoped correction only if a verified issue prevents the committed current version from running at all. Explain it first, isolate the change, and obtain owner approval. Prefer documenting blockers over speculative fixes.

### F. Completion gate
Do not proceed to image repair automatically. Submit the baseline recovery report and wait for the owner to confirm that the current version has been successfully re-obtained. The owner may then hand the separate repair prompt to another AI/model.

## STAGE 2 — DEFERRED TASK (NOT YOUR FIRST TASK)

After Stage 1 is accepted, a subsequent AI will receive a separate prompt to investigate and permanently correct the image-quality/original-delivery problem. The owner reports that some images look low-resolution and full-view originals take too long to load. This is a symptom report, not a proven diagnosis.

Do not begin Stage 2 unless the owner explicitly asks you to take it on after baseline recovery. The Stage 2 prompt will require comparison of actual browser-delivered images against original master files, request/response inspection, cache and preview analysis, and a minimal evidence-led fix.

## Project invariants

Preserve ETHEREALISM's existing final-stage identity: deep-blue environment, silver/pearl typography, restrained orange counterlight, Optical Aperture, photography sphere, three film ribbons, archive structure, About/Contact, original media, manifests, IDs, order, credits, one audio engine, one background system and single-file build contract.

Original masters are immutable. No deployment or hosting changes without explicit owner approval.

## First response to the owner

Confirm that you understand the assignment is **baseline recovery only**. State that you will not fix the image issue in this stage. Then begin source and environment recovery, and report evidence rather than assumptions.


## Deferred Stage 2 prompt

The later AI must use [`docs/IMAGE-DELIVERY-REPAIR-PROMPT.md`](./docs/IMAGE-DELIVERY-REPAIR-PROMPT.md) only after Stage 1 baseline recovery has been completed and accepted by the owner. Do not execute that prompt as part of the initial takeover.
