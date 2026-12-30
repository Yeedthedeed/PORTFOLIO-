import { useEffect, useState } from "react";

/**
 * DEVICE LAYOUT
 *
 * One source of truth for the device class used by the responsive layouts.
 * The classification is written to `<html data-layout>` so CSS, diagnostics
 * and the menu switcher all agree on the active presentation.
 *
 *   phone   — up to 767px, or a coarse pointer up to 600px
 *   tablet  — 768–1180px, or any coarse pointer between 601 and 1400px
 *   desktop — everything else
 *
 * Real devices always receive their own layout automatically. A manual
 * override is available from the site menu for previewing.
 */
export type LayoutMode = "phone" | "tablet" | "desktop";
export type LayoutPreference = LayoutMode | "auto";
export type Orientation = "portrait" | "landscape";

/**
 * Orientation is read from the screen when the platform exposes it, and falls
 * back to the viewport ratio. Some mobile browsers report a stale
 * `innerWidth/innerHeight` for a frame or two during rotation, so callers
 * re-check after a short delay as well.
 */
export function detectOrientation(): Orientation {
  if (typeof window === "undefined") return "landscape";
  /*
   * Follow the VIEWPORT, exactly as the CSS `(orientation: portrait)` media
   * query does. `screen.orientation` describes the physical display, so on a
   * desktop monitor it reports "landscape" even inside a tall, narrow window —
   * using it first would disagree with the layout actually being rendered.
   */
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w !== h) return w > h ? "landscape" : "portrait";
  try {
    const type = window.screen?.orientation?.type;
    if (type && /portrait/.test(type)) return "portrait";
    if (type && /landscape/.test(type)) return "landscape";
  } catch { /* older browser */ }
  return "portrait";
}

const STORAGE_KEY = "iv-layout-preference";
const EVENT = "iv:layout-preference";

export function detectLayout(): LayoutMode {
  if (typeof window === "undefined") return "desktop";
  const width = window.innerWidth;
  const height = window.innerHeight;
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  /* A phone turned sideways is still a phone. */
  const shortSide = Math.min(width, height);
  if (shortSide < 600 && coarse) return "phone";
  if (width < 768) return "phone";

  if (coarse) {
    if (width <= 1400) return "tablet";
    return "desktop";
  }
  if (width <= 1180) return "tablet";
  return "desktop";
}

export function readLayoutPreference(): LayoutPreference {
  if (typeof window === "undefined") return "auto";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "phone" || stored === "tablet" || stored === "desktop"
    ? stored
    : "auto";
}

export function setLayoutPreference(preference: LayoutPreference) {
  if (typeof window === "undefined") return;
  if (preference === "auto") window.localStorage.removeItem(STORAGE_KEY);
  else window.localStorage.setItem(STORAGE_KEY, preference);
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function useDeviceLayout() {
  const [preference, setPreference] = useState<LayoutPreference>(() =>
    readLayoutPreference()
  );
  const [detected, setDetected] = useState<LayoutMode>(() => detectLayout());
  const [orientation, setOrientation] = useState<Orientation>(() =>
    detectOrientation()
  );

  /**
   * Rotation and toolbar collapse both change the viewport without a reload.
   * `resize` is coalesced to one call per frame; `orientationchange` and
   * `screen.orientation.change` schedule extra checks because several mobile
   * browsers publish the new dimensions late.
   */
  useEffect(() => {
    let raf = 0;
    const apply = () => {
      raf = 0;
      setDetected(detectLayout());
      setOrientation(detectOrientation());
    };
    const schedule = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(apply);
    };
    const recheckSoon = () => {
      schedule();
      window.setTimeout(schedule, 120);
      window.setTimeout(schedule, 420);
      window.setTimeout(schedule, 900);
    };

    apply();
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("orientationchange", recheckSoon, { passive: true });
    window.visualViewport?.addEventListener("resize", schedule, { passive: true });

    let orientationMedia: MediaQueryList | null = null;
    const onOrientationQuery = () => recheckSoon();
    try {
      orientationMedia = window.matchMedia("(orientation: portrait)");
      orientationMedia.addEventListener?.("change", onOrientationQuery);
    } catch { /* unsupported */ }

    const screenOrientation = (window.screen as Screen & { orientation?: ScreenOrientation }).orientation;
    screenOrientation?.addEventListener?.("change", recheckSoon);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("orientationchange", recheckSoon);
      window.visualViewport?.removeEventListener("resize", schedule);
      orientationMedia?.removeEventListener?.("change", onOrientationQuery);
      screenOrientation?.removeEventListener?.("change", recheckSoon);
    };
  }, []);

  useEffect(() => {
    const sync = () => setPreference(readLayoutPreference());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const layout: LayoutMode =
    preference === "auto" ? detected : preference;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.layout = layout;
    root.dataset.orientation = orientation;
    root.dataset.pointer = window.matchMedia("(pointer: coarse)").matches
      ? "coarse"
      : "fine";
  }, [layout, orientation]);

  return {
    layout,
    detected,
    orientation,
    preference,
    setPreference: setLayoutPreference,
  };
}
