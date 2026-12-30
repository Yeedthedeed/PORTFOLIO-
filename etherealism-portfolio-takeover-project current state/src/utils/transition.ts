/**
 * SEAMLESS SURFACE TRANSITION — Phase 08
 *
 * The portfolio and its archives are two states of one experience. This module
 * is the single coordinator for surface changes; components never touch the
 * View Transitions API directly.
 *
 * Why the change
 * --------------
 * `document.startViewTransition()` runs its update callback on a later frame and
 * briefly replaces the live page with a snapshot overlay. For an *overlay*
 * surface this produced two real defects: a close issued immediately after an
 * open could be overwritten by the still-queued open callback, and keyboard
 * input during the snapshot could be swallowed. Both are race conditions, and
 * neither is acceptable for an archive the visitor must be able to dismiss.
 *
 * The archives already carry their own weighted Framer Motion dissolve
 * (AnimatePresence + `motionDuration`). That dissolve is the transition. This
 * coordinator therefore applies state synchronously and deterministically:
 *
 *   • the requested state is committed in the same frame as the input
 *   • a newer request always supersedes an older one
 *   • Escape immediately after open is honoured
 *   • reduced motion needs no special path — durations collapse to a cut
 *   • no queued callbacks, no timers, no listeners, no view-transition state
 *
 * `flushSync` guarantees React has committed before the caller continues, so
 * focus handling and scroll locking observe the final DOM.
 */

import { flushSync } from "react-dom";

/** Monotonic surface intent. Kept for tooling/introspection and tests. */
let surfaceIntent = 0;

/** Whether a surface change is in flight. Synchronous application means no. */
export function isSurfaceTransitioning(): boolean {
  return false;
}

/**
 * Apply a surface state change atomically, superseding any earlier request.
 * Safe to call from rapid pointer, keyboard or touch input.
 */
export function runSurfaceTransition(apply: () => void): void {
  if (typeof document === "undefined") {
    apply();
    return;
  }
  surfaceIntent += 1;
  try {
    flushSync(apply);
  } catch {
    /* Already inside a flush (rare) — the update still applies. */
    apply();
  }
}

/** Kept for lifecycle symmetry; no pending animation state exists. */
export function releaseSurfaceTransition(): void {
  surfaceIntent = 0;
}

/** Read-only introspection for QA tooling. */
export function surfaceIntentCount(): number {
  return surfaceIntent;
}

/** Backwards-compatible exports retained for any existing diagnostics. */
export const SURFACE_TRANSITION_KEY = "--etherealism-surface";
export const SURFACE_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
