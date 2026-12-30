/**
 * ETHEREALISM — MOTION SYSTEM (Phase 08)
 *
 * One small, authoritative language for duration, easing, weight, stagger and
 * reduced-motion. Motion must read as physical: things have mass, they settle,
 * and they never make the visitor wait or fight for control.
 *
 * Principles
 *   • weighted, not springy — exits are faster than entrances
 *   • short enough to feel responsive, long enough to read a photograph
 *   • one shared easing family; no per-component inventions
 *   • depth is expressed with small distances, never long camera moves
 *   • reduced motion removes movement and parallax but keeps every state
 *     change, all content and every interaction available
 */

export const ease = {
  /** Primary settle — decisive start, long weighty tail. */
  out: [0.16, 1, 0.3, 1] as [number, number, number, number],
  /** Exits — quicker so the visitor is never held. */
  in: [0.7, 0, 0.84, 0] as [number, number, number, number],
  /** Symmetric chapter movement. */
  inOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
  /** Reserved for the archive dissolve, matched to the view transition. */
  surface: [0.22, 1, 0.36, 1] as [number, number, number, number],
  linear: "linear" as const,
} as const;

/**
 * Canonical durations (seconds). Deliberately few.
 * micro  — control feedback
 * quick  — overlays dismiss, hover/focus states
 * base   — archive surfaces, selected still
 * reveal — editorial reveals
 * chapter— chapter handoff / hero entry
 */
export const dur = {
  micro: 0.2,
  quick: 0.32,
  base: 0.5,
  reveal: 0.9,
  chapter: 1.2,
  /* Backwards-compatible aliases for preserved, unmounted legacy components.
     Live surfaces should use the canonical names above. */
  short: 0.5,
  long: 0.9,
  epic: 1.2,
} as const;

/** Spatial depth budget (px). Small, so nothing lurches. */
export const distance = {
  hair: 4,
  tight: 10,
  base: 18,
  deep: 32,
  hero: 48,
} as const;

/** Ordered stagger for lists and grids; capped so nothing crawls. */
export const stagger = {
  item: 0.06,
  group: 0.09,
  max: 0.42,
} as const;

/** Selected-still handoff inside the sphere: preserves the approved timing. */
export const handoff = {
  form: 0.5,
  spin: 0.55,
  total: 1.05,
} as const;

/** Read the visitor's motion preference at call time (no listeners leaked). */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

/**
 * A Framer Motion transition shaped by the tokens.
 * Under reduced motion the duration collapses to a near-cut and the distance
 * is removed by the caller via `travel()`.
 */
export function transition(
  duration: keyof typeof dur = "base",
  easing: keyof typeof ease = "out"
): { duration: number; ease: [number, number, number, number] } {
  return {
    duration: prefersReducedMotion() ? 0.001 : dur[duration],
    ease: ease[easing] as [number, number, number, number],
  };
}

/** Duration helper: collapse to a cut under reduced motion. */
export function motionDuration(seconds: number): number {
  return prefersReducedMotion() ? 0.001 : seconds;
}

/** Distance helper: zero under reduced motion, token value otherwise. */
export function travel(value: number = distance.base): number {
  return prefersReducedMotion() ? 0 : value;
}

/** Stagger delay, clamped, and disabled under reduced motion. */
export function delay(index: number, step: number = stagger.item): number {
  if (prefersReducedMotion()) return 0;
  return Math.min(index * step, stagger.max);
}

/**
 * Shared reveal contract for editorial surfaces: a short rise and dissolve.
 * Kept as a function so the preference is evaluated at mount-time, not
 * frozen at module load.
 */
export function reveal(offset: number = distance.base) {
  const reduce = prefersReducedMotion();
  return {
    initial: { opacity: 0, y: reduce ? 0 : offset },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" as const },
    transition: { duration: reduce ? 0.001 : dur.reveal, ease: ease.out },
  };
}
