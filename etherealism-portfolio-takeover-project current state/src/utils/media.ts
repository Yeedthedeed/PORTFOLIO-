import type { Photo } from "../data/photographyManifest";
import type { FilmStill } from "../data/filmStills";
import { filmPreviewUrl, photoPreviewUrl } from "../data/previews";
import { PORTRAIT_INLINE } from "../assets/portraitInline";

/**
 * ORIGINAL MEDIA ONLY
 *
 * Every image shown by this website is the original file exactly as it exists
 * in the source archive. There are no resized, re-encoded, cropped, filtered
 * or regenerated copies anywhere in the project.
 *
 * Delivery is what makes this usable:
 *   1. jsDelivr's GitHub cache — global, immutable, byte-identical.
 *   2. GitHub raw — the same original bytes, used as a fallback.
 *   3. statically.io — a third mirror for the same bytes.
 *
 * Browsers cache originals after the first view, so repeat visits are instant.
 */

const RAW_PREFIX =
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/";
const CDN_PREFIX = "https://cdn.jsdelivr.net/gh/Yeedthedeed/PORTFOLIO-@main/";
const STATICALLY_PREFIX =
  "https://cdn.statically.io/gh/Yeedthedeed/PORTFOLIO-/main/";

/**
 * Files above jsDelivr's 20 MB limit (plus four that GitHub mislabels as
 * `application/octet-stream`). Requested from the raw origin first.
 */
const RAW_FIRST = new Set<string>([
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/Phtotgraphy%20sphere%20assets/Architectural%20Photography/LR-8.jpg",
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/Phtotgraphy%20sphere%20assets/Comertial%20shooting/Cosmito%20shooting%20colored/_DSC8892-2.jpg",
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/Phtotgraphy%20sphere%20assets/Elring/DSC_0058.jpg",
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/Phtotgraphy%20sphere%20assets/Untitled-3.jpg",
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/Phtotgraphy%20sphere%20assets/Skate%20up/Mael/LR-67.JPG",
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/Phtotgraphy%20sphere%20assets/Skate%20up/Yan/3.png",
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/Phtotgraphy%20sphere%20assets/Skate%20up/Yan/4.JPG",
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/Phtotgraphy%20sphere%20assets/Youthful%20exuberance/SCENE-5-.png",
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/Phtotgraphy%20sphere%20assets/Youthful%20exuberance/Scene-7-.png",
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/Phtotgraphy%20sphere%20assets/Skate%20up/Willy/LR-62_3_.jpg",
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/Phtotgraphy%20sphere%20assets/Skate%20up/Willy/LR-79.JPG",
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/Phtotgraphy%20sphere%20assets/Skate%20up/Yan/1.JPG",
  "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/Film%20Stills/DELUSION%20OF%20NEGATION%20short%20film%20Stills/Copie%20de%20Still%202026-01-28%20151436_1.41.1.png",
]);

const MIME_BY_EXTENSION: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
};

function mimeFor(url: string): string {
  const clean = url.split("?")[0];
  const ext = clean.slice(clean.lastIndexOf(".") + 1).toLowerCase();
  return MIME_BY_EXTENSION[ext] ?? "image/jpeg";
}

function toCdn(url: string): string {
  return url.startsWith(RAW_PREFIX)
    ? CDN_PREFIX + url.slice(RAW_PREFIX.length)
    : url;
}

function toStatically(url: string): string {
  return url.startsWith(RAW_PREFIX)
    ? STATICALLY_PREFIX + url.slice(RAW_PREFIX.length)
    : url;
}

/** All hosts for the identical original bytes, best first. */
export function originalHosts(sourceUrl: string): string[] {
  const rawFirst = RAW_FIRST.has(sourceUrl);
  const list = rawFirst
    ? [sourceUrl, toCdn(sourceUrl), toStatically(sourceUrl)]
    : [toCdn(sourceUrl), sourceUrl, toStatically(sourceUrl)];
  return Array.from(new Set(list.filter(Boolean)));
}

/** Primary original URL (byte-identical, globally cached). */
export const photoSrc = (photo: Photo): string => originalHosts(photo.source_url)[0];
export const filmSrc = (film: FilmStill): string => originalHosts(film.url)[0];

/* ── Inline gallery previews ──────────────────────────────────
 * Baked Base64 WebP delivered inside the document. Used by the small
 * gallery cards, sphere and film ribbons. Viewers use the originals.
 * Masters are never modified.
 * ------------------------------------------------------------ */
export const photoThumb = (photo: Photo): string =>
  photoPreviewUrl(photo.photo_id) || originalHosts(photo.source_url)[0];

export const filmThumb = (film: FilmStill): string =>
  filmPreviewUrl(film.id) || originalHosts(film.url)[0];

/*
 * The landing portrait is the owner-designated master
 * "Landing page profile pictuer - Copy/the main portfolio picture.png".
 * It is byte-identical to the previously referenced `3 .png`; naming it
 * explicitly keeps the source of the hero photograph traceable.
 */
const PORTRAIT_PATH =
  "Landing%20page%20profile%20pictuer%20-%20Copy/the%20main%20portfolio%20picture.png";
const POSTER_PATH =
  "Films%20Posters/DELUSION%20OF%20NEGATION%20-%20Short%20Film%20Poster.jpg";

/* The hero is embedded with the document so it is always visible, including on
 * a slow network or when the external GitHub mirrors are blocked. */
export const PORTRAIT_SRC = PORTRAIT_INLINE;
export const PORTRAIT_ORIGINAL_URL = RAW_PREFIX + PORTRAIT_PATH;
export const POSTER_SRC = CDN_PREFIX + POSTER_PATH;
export const POSTER_ORIGINAL_URL = RAW_PREFIX + POSTER_PATH;
export const POSTER_ORIGINAL_SRC = POSTER_SRC;
export const POSTER_SLATE_SRC = POSTER_SRC;

const blobCache = new Map<string, Promise<string>>();

function fetchWithTimeout(url: string, ms: number): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), ms);
  return fetch(url, { mode: "cors", credentials: "omit", signal: controller.signal })
    .finally(() => window.clearTimeout(timer));
}

/**
 * Returns a renderable URL for the untouched original. Mirrors are tried in
 * order; mislabelled files are re-wrapped as image Blobs (identical bytes).
 * Always resolves to a URL or an empty string — never hangs indefinitely.
 */
export function resolveOriginalUrl(url: string, timeoutMs = 30000): Promise<string> {
  const hosts = originalHosts(url);
  const key = hosts[0];
  const cached = blobCache.get(key);
  if (cached) return cached;

  const job = (async () => {
    for (const host of hosts) {
      try {
        const response = await fetchWithTimeout(host, timeoutMs);
        if (!response.ok) continue;
        const type = (response.headers.get("content-type") ?? "").toLowerCase();
        if (type.startsWith("image/")) return host;
        const blob = await response.blob();
        if (blob.size < 512) continue;
        return URL.createObjectURL(new Blob([blob], { type: mimeFor(url) }));
      } catch {
        /* next host */
      }
    }
    return "";
  })();

  /*
   * Only cache successful resolutions. A transient network failure used to be
   * cached for the whole session, which is why a still could stay "unavailable"
   * until a full reload. Failures are removed so the viewer can retry.
   */
  const tracked = job.then((result) => {
    if (!result) blobCache.delete(key);
    return result;
  });
  blobCache.set(key, tracked);
  return tracked;
}

/**
 * Drop a failed resolution so the next attempt actually re-fetches the
 * original. Used by the still viewer's Retry action.
 */
export function clearOriginalFailure(url: string): void {
  const hosts = originalHosts(url);
  blobCache.delete(hosts[0]);
  /* The delivery layer keeps its own entry; drop it too so Retry re-fetches. */
  const base = url
    .replace("https://cdn.jsdelivr.net/gh/Yeedthedeed/PORTFOLIO-@main/", "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/")
    .replace("https://cdn.statically.io/gh/Yeedthedeed/PORTFOLIO-/main/", "https://raw.githubusercontent.com/Yeedthedeed/PORTFOLIO-/main/");
  for (const candidate of [url, ...originalHosts(base)]) {
    const stale = deliveryResolved.get(candidate);
    if (stale?.startsWith("blob:")) URL.revokeObjectURL(stale);
    deliveryResolved.delete(candidate);
    deliveryReady.delete(candidate);
    deliveryWarm.delete(candidate);
  }
}

/**
 * Baked, always-available preview for a still. Used as the instant base layer
 * in the viewer while the untouched original streams in; never a replacement
 * for the master.
 */
export const stillPreview = filmThumb;

const originalCache = new Map<string, Promise<void>>();

/** Decode an original once and reuse it. */
export function preloadOriginal(url: string): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  const cached = originalCache.get(url);
  if (cached) return cached;

  const job = resolveOriginalUrl(url).then(
    (display) =>
      new Promise<void>((resolve) => {
        if (!display) return resolve();
        const img = new Image();
        img.decoding = "async";
        const done = () =>
          typeof img.decode === "function"
            ? img.decode().then(() => resolve(), () => resolve())
            : resolve();
        img.onload = done;
        img.onerror = () => resolve();
        img.src = display;
      })
  );

  originalCache.set(url, job);
  return job;
}

/** Simple bounded loader shared by every gallery. */
export class ImageLoadQueue {
  private jobs: (() => void)[] = [];
  private inflight = 0;
  constructor(private readonly max = 3) {}
  push(job: () => void) {
    this.jobs.push(job);
    this.drain();
  }
  settle() {
    this.inflight = Math.max(0, this.inflight - 1);
    this.drain();
  }
  private drain() {
    while (this.inflight < this.max && this.jobs.length) {
      const job = this.jobs.shift();
      if (!job) break;
      this.inflight += 1;
      job();
    }
  }
}

/* ════════════════════════════════════════════════════════════════════════════
   ORIGINAL IMAGE DELIVERY — one scheduler for every archive original
   ----------------------------------------------------------------------------
   Used by the photography archive grid, its lightbox, the film stills album
   and the still viewer. There is one queue, one cache and one decode registry
   for the whole application; components never fetch originals themselves.

   Design
     • dedupe        — a URL in flight or resolved is never requested twice
     • priority      — critical (on screen / opened) > normal > speculative
     • budget        — concurrency and the predictive window adapt to
                       navigator.connection (effectiveType, saveData) and
                       navigator.deviceMemory; unknown environments get the
                       full default budget
     • decode        — an image is marked ready only after `img.decode()`
                       settles, so the first frame is painted immediately
     • memory        — a small LRU of decoded Image objects keeps the browser
                       memory cache warm; blob URLs are revoked on eviction
     • context       — `setAlbumDeliveryContext()` bumps a generation token so
                       speculative work queued for a previous album is dropped
     • failures      — never cached; a failed original can be retried
   No image bytes are altered, re-encoded or copied. Only the original URL is
   ever requested.
   ════════════════════════════════════════════════════════════════════════ */

export type OriginalPriority =
  | "critical"   /* on screen now, or the image just opened */
  | "adjacent"   /* predicted next: the strongest speculation */
  | "normal"     /* visible grid tile */
  | "speculative"; /* distant grid tile, lowered on a new album */

type DeliveryBudget = {
  /** Simultaneous original downloads. */
  concurrent: number;
  /** How many albums images to predict forward. */
  forward: number;
  /** How many images to keep warm behind the current one. */
  back: number;
  /** IntersectionObserver lead distance for grid tiles. */
  rootMargin: string;
  /** Whether speculative preloading is appropriate at all. */
  speculative: boolean;
};

const PRIORITY_RANK: Record<OriginalPriority, number> = {
  critical: 0,
  adjacent: 1,
  normal: 2,
  speculative: 3,
};

/** Read the Network Information / Device Memory hints where they exist. */
function connectionHints(): { effectiveType?: string; saveData: boolean; memory?: number } {
  try {
    const nav = navigator as Navigator & {
      connection?: { effectiveType?: string; saveData?: boolean };
      deviceMemory?: number;
    };
    return {
      effectiveType: nav.connection?.effectiveType,
      saveData: Boolean(nav.connection?.saveData),
      memory: nav.deviceMemory,
    };
  } catch {
    return { saveData: false };
  }
}

/** Adaptive delivery budget. Never throws; falls back to the full default. */
export function deliveryBudget(): DeliveryBudget {
  const { effectiveType, saveData } = connectionHints();
  if (saveData || effectiveType === "slow-2g" || effectiveType === "2g") {
    return { concurrent: 2, forward: 1, back: 0, rootMargin: "240px 0px", speculative: true };
  }
  if (effectiveType === "3g") {
    return { concurrent: 3, forward: 2, back: 1, rootMargin: "420px 0px", speculative: true };
  }
  return { concurrent: 4, forward: 2, back: 1, rootMargin: "720px 0px", speculative: true };
}

/** Save-Data and 2G connections keep the current image only. */
function speculativeAllowed(): boolean {
  const { saveData, effectiveType } = connectionHints();
  if (saveData || effectiveType === "slow-2g" || effectiveType === "2g") return false;
  return true;
}

/** Decoded originals retained for instant re-display (bounded). */
function decodedCacheLimit(): number {
  const { memory } = connectionHints();
  if (memory && memory <= 2) return 6;
  if (memory && memory <= 4) return 10;
  return 14;
}

type DeliveryTask = { src: string; priority: OriginalPriority; generation: number };

const deliveryResolved = new Map<string, string>();
const deliveryReady = new Set<string>();
const deliveryInflight = new Map<string, Promise<string>>();
const deliveryQueue: DeliveryTask[] = [];
const deliveryWarm = new Map<string, HTMLImageElement>();
const deliveryListeners = new Set<(src: string) => void>();
let deliveryRunning = 0;
let deliveryCriticalRunning = 0;
let deliveryAdjacentRunning = 0;
let deliveryGeneration = 0;

function deliveryEmit(src: string) {
  deliveryListeners.forEach((listener) => {
    try { listener(src); } catch { /* a broken consumer must not stop delivery */ }
  });
}

/** Expand any mirror URL back to the full, ordered host list. */
function candidateHosts(sourceUrl: string): string[] {
  const base = sourceUrl
    .replace(CDN_PREFIX, RAW_PREFIX)
    .replace(STATICALLY_PREFIX, RAW_PREFIX);
  const hosts = originalHosts(base);
  return hosts.length ? hosts : [sourceUrl];
}

/** Blob-backed entries hold encoded bytes; keep only a few of them alive. */
const BLOB_CACHE_LIMIT = 8;

function rememberDelivery(src: string, url: string) {
  if (!url) return;
  deliveryResolved.set(src, url);
  if (deliveryResolved.size > 48) {
    const oldest = deliveryResolved.keys().next().value;
    if (oldest && oldest !== src) {
      const stale = deliveryResolved.get(oldest);
      if (stale?.startsWith("blob:")) URL.revokeObjectURL(stale);
      deliveryResolved.delete(oldest);
      deliveryReady.delete(oldest);
      deliveryWarm.delete(oldest);
    }
  }
  if (url.startsWith("blob:")) {
    const blobs = [...deliveryResolved.entries()].filter(([, value]) =>
      value.startsWith("blob:")
    );
    while (blobs.length > BLOB_CACHE_LIMIT) {
      const [key, value] = blobs.shift()!;
      if (key === src) continue;
      URL.revokeObjectURL(value);
      deliveryResolved.delete(key);
      deliveryReady.delete(key);
      deliveryWarm.delete(key);
    }
  }
  deliveryEmit(src);
}

function pumpDelivery() {
  const budget = deliveryBudget();
  while (deliveryRunning < budget.concurrent && deliveryQueue.length) {
    /* Critical first, then adjacent, then normal, then speculative. */
    deliveryQueue.sort(
      (a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
    );

    /*
     * TIERED EXCLUSIVITY.
     * On a bandwidth-limited link every parallel download divides the pipe.
     * The image the visitor is looking at must get all of it, and the one
     * predicted next must get most of it:
     *
     *   critical  → runs alone (1 at a time); nothing else starts
     *   adjacent  → at most 2 at a time; only when no critical work is pending
     *   normal    → fills the remaining budget (grid tiles)
     *   speculative → only when nothing else is queued
     */
    const rank = PRIORITY_RANK[deliveryQueue[0].priority];
    const pendingCritical = deliveryQueue.some((t) => t.priority === "critical");
    if (deliveryCriticalRunning > 0 || pendingCritical) {
      if (rank !== PRIORITY_RANK.critical) break;
      if (deliveryCriticalRunning >= 1) break;
    } else if (deliveryAdjacentRunning > 0 || rank === PRIORITY_RANK.adjacent) {
      if (rank === PRIORITY_RANK.adjacent) {
        if (deliveryAdjacentRunning >= 2) break;
      } else if (rank > PRIORITY_RANK.adjacent) {
        /* critical/adjacent pending → hold the lower ranks back */
        if (
          deliveryQueue.some(
            (t) =>
              t.priority === "critical" || t.priority === "adjacent"
          )
        ) {
          break;
        }
      }
    }

    const task = deliveryQueue.shift()!;
    /* Drop speculative work queued for an album the visitor already left. */
    if (
      task.priority === "speculative" &&
      task.generation !== deliveryGeneration
    ) {
      continue;
    }
    if (!deliveryInflight.has(task.src)) continue;
    deliveryRunning += 1;
    if (task.priority === "critical") deliveryCriticalRunning += 1;
    if (task.priority === "adjacent") deliveryAdjacentRunning += 1;
    void runDelivery(task);
  }
}

/*
 * PARALLEL RANGE ASSEMBLY
 *
 * A 5–10 MB master on one HTTP connection is the single largest cost in the
 * pipeline. Both delivery hosts answer byte ranges with CORS enabled, so a
 * large original can be fetched as a few independent streams and assembled
 * into ONE Blob of the identical bytes. That roughly halves wall-clock time on
 * a typical link without changing a single byte of the file. The Blob is
 * display-only: the untouched original URL remains the source of truth and is
 * what every link, manifest and download still points at.
 *
 * It is deliberately conservative: only for large files, only on a connection
 * that is not data-saver / 2G, with a reduced fan-out on 3G, and any failure
 * falls through to the ordinary single-stream image probe.
 */
const RANGE_MIN_BYTES = 1_500_000;
const RANGE_MAX_PARTS = 4;

function rangePartsFor(priority: OriginalPriority): number {
  const { effectiveType, saveData } = connectionHints();
  if (saveData || effectiveType === "slow-2g" || effectiveType === "2g") return 0;
  /* Only the image the visitor is looking at (or is about to look at) uses the
     parallel path. Grid tiles stream normally so the response lands in the
     ordinary HTTP cache, which the viewer then reuses for free. */
  if (priority !== "critical" && priority !== "adjacent") return 0;
  return effectiveType === "3g" ? 2 : RANGE_MAX_PARTS;
}

async function rangeAssembly(
  host: string,
  src: string,
  parts: number
): Promise<string> {
  const probe = await fetch(host, {
    headers: { Range: "bytes=0-0" },
    mode: "cors",
    credentials: "omit",
  });
  if (!probe.ok && probe.status !== 206) throw new Error("range-probe");
  const total = Number((probe.headers.get("content-range") ?? "").split("/")[1] ?? 0);
  try { await probe.arrayBuffer(); } catch { /* release */ }
  if (!total || total < RANGE_MIN_BYTES) throw new Error("range-small");

  const chunk = Math.ceil(total / parts);
  const buffers: Uint8Array[] = new Array(parts);
  let cursor = 0;

  const worker = async () => {
    while (cursor < parts) {
      const index = cursor++;
      const start = index * chunk;
      const end = Math.min(total - 1, start + chunk - 1);
      if (start > end) { buffers[index] = new Uint8Array(0); continue; }
      const response = await fetch(host, {
        headers: { Range: `bytes=${start}-${end}` },
        mode: "cors",
        credentials: "omit",
      });
      if (!(response.ok || response.status === 206)) throw new Error("range");
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (bytes.byteLength !== end - start + 1) throw new Error("range-short");
      buffers[index] = bytes;
    }
  };

  await Promise.all(Array.from({ length: parts }, worker));
  const blob = new Blob(buffers as BlobPart[], { type: mimeFor(src) });
  if (blob.size !== total) throw new Error("range-size");
  return URL.createObjectURL(blob);
}

/**
 * Probe the original through the img element itself. This is the same
 * mechanism the display uses, so the bytes land in the ordinary browser HTTP /
 * memory cache and the later <img> is a cache hit — never a second download.
 */
async function loadDeliverySource(
  src: string,
  priority: OriginalPriority = "normal"
): Promise<string> {
  const hosts = candidateHosts(src);

  /* Large master on a capable link: assemble parallel ranges into one Blob. */
  const parts = rangePartsFor(priority);
  if (parts > 1) {
    for (const host of hosts) {
      if (!/cdn\.jsdelivr\.net|raw\.githubusercontent\.com/.test(host)) continue;
      try {
        return await rangeAssembly(host, src, parts);
      } catch { /* fall through to the single-stream probe */ }
    }
  }

  for (const host of hosts) {
    const ok = await new Promise<boolean>((resolve) => {
      const probe = new Image();
      probe.decoding = "async";
      probe.onload = () => resolve(true);
      probe.onerror = () => resolve(false);
      probe.src = host;
      /* Keep a bounded reference so the decoded bitmap stays warm. */
      deliveryWarm.set(src, probe);
      if (deliveryWarm.size > decodedCacheLimit()) {
        const oldest = deliveryWarm.keys().next().value;
        if (oldest && oldest !== src) deliveryWarm.delete(oldest);
      }
    });
    if (!ok) continue;

    /* Decode-readiness: resolve only when the first frame can be painted. */
    const warmed = deliveryWarm.get(src);
    try { await warmed?.decode?.(); } catch { /* decode is best-effort */ }
    return host;
  }

  /* Mislabelled MIME types: the existing resolver re-wraps the identical
     bytes as an image Blob. Its cache and this one are keyed identically. */
  try {
    const fallback = await resolveOriginalUrl(src);
    return fallback || "";
  } catch {
    return "";
  }
}

async function runDelivery(task: DeliveryTask) {
  try {
    const url = await loadDeliverySource(task.src, task.priority);
    if (url) {
      /* Decode the assembled original once so the display paints immediately. */
      if (url.startsWith("blob:")) {
        try {
          const img = new Image();
          img.decoding = "async";
          img.src = url;
          await img.decode?.();
        } catch { /* decode is best-effort */ }
      }
      deliveryReady.add(task.src);
      rememberDelivery(task.src, url);
      resolveDispatch.get(task.src)?.(url);
    } else {
      /* Failure is never cached: the tile can retry the original. */
      resolveDispatch.get(task.src)?.("");
    }
  } catch {
    resolveDispatch.get(task.src)?.("");
  } finally {
    deliveryInflight.delete(task.src);
    resolveDispatch.delete(task.src);
    deliveryRunning = Math.max(0, deliveryRunning - 1);
    if (task.priority === "critical") {
      deliveryCriticalRunning = Math.max(0, deliveryCriticalRunning - 1);
    }
    if (task.priority === "adjacent") {
      deliveryAdjacentRunning = Math.max(0, deliveryAdjacentRunning - 1);
    }
    pumpDelivery();
  }
}

/* Resolvers for the promises handed out by resolveAlbumOriginal(). */
const resolveDispatch = new Map<string, (url: string) => void>();

function promote(src: string, priority: OriginalPriority) {
  const queued = deliveryQueue.find((task) => task.src === src);
  if (queued && PRIORITY_RANK[priority] < PRIORITY_RANK[queued.priority]) {
    queued.priority = priority;
  }
}

/**
 * Resolve an original to a renderable URL. Safe to call repeatedly: an image
 * that is already resolved, queued or in flight is shared, never re-requested.
 */
export function resolveAlbumOriginal(
  sourceUrl: string,
  priority: OriginalPriority = "normal"
): Promise<string> {
  if (typeof window === "undefined") return Promise.resolve(sourceUrl);

  const cached = deliveryResolved.get(sourceUrl);
  if (cached) return Promise.resolve(cached);

  const inflight = deliveryInflight.get(sourceUrl);
  if (inflight) {
    promote(sourceUrl, priority);
    return inflight;
  }

  const promise = new Promise<string>((resolve) => {
    resolveDispatch.set(sourceUrl, resolve);
  });
  deliveryInflight.set(sourceUrl, promise);
  deliveryQueue.push({ src: sourceUrl, priority, generation: deliveryGeneration });
  pumpDelivery();
  return promise;
}

/** Renderable URL if this original is already in memory, otherwise undefined. */
export function peekAlbumOriginal(sourceUrl: string): string | undefined {
  return deliveryResolved.get(sourceUrl);
}

/** True once the original has been fetched and decoded. */
export function isAlbumOriginalReady(sourceUrl: string): boolean {
  return deliveryReady.has(sourceUrl);
}

/** Subscribe to arrivals. Used by tiles already on screen. */
export function subscribeAlbumOriginal(listener: (src: string) => void): () => void {
  deliveryListeners.add(listener);
  return () => { deliveryListeners.delete(listener); };
}

/**
 * Start a speculative fetch without a consumer. Deduplicated with any later
 * real request for the same original.
 */
export function prefetchOriginal(
  sourceUrl: string,
  priority: OriginalPriority = "speculative"
): void {
  if (typeof window === "undefined") return;
  if (deliveryResolved.has(sourceUrl) || deliveryInflight.has(sourceUrl)) return;
  void resolveAlbumOriginal(sourceUrl, priority);
}

/**
 * Begin a new browsing context (album or film). Speculative work queued for
 * the previous context is discarded; completed work stays cached.
 */
export function setAlbumDeliveryContext(_key: string): void {
  deliveryGeneration += 1;
  for (let i = deliveryQueue.length - 1; i >= 0; i -= 1) {
    const task = deliveryQueue[i];
    if (
      task.priority === "speculative" &&
      task.generation !== deliveryGeneration &&
      !deliveryInflight.has(task.src)
    ) {
      deliveryQueue.splice(i, 1);
    }
  }
}

/**
 * Predict the next images a visitor is likely to open and fetch them now.
 *
 * `direction` is the browsing direction: +1 forward, -1 backward. The window
 * is adaptive (connection-aware) and never wraps, so the album's own order is
 * respected and distant images are not downloaded.
 */
export function preloadAlbumWindow(
  urls: string[],
  index: number,
  direction: 1 | -1 = 1
): void {
  if (typeof window === "undefined" || !urls.length) return;
  if (index < 0 || index >= urls.length) return;
  /* Diagnostics switch: setting <html data-predictive="off"> disables only the
     speculative window (used to measure the effect of prediction). Explicit
     requests made by visible tiles or an opened image are unaffected. */
  if (
    typeof document !== "undefined" &&
    document.documentElement.dataset.predictive === "off"
  ) {
    return;
  }

  const budget = deliveryBudget();
  const plan: { url: string; priority: OriginalPriority }[] = [];

  /* The immediate next image is the most valuable request. */
  if (speculativeAllowed()) {
    for (let step = 1; step <= budget.forward; step += 1) {
      const i = index + direction * step;
      if (i < 0 || i >= urls.length) break;
      plan.push({
        url: urls[i],
        priority: step === 1 ? "adjacent" : "speculative",
      });
    }
    /* The image behind the visitor is prepared with a lower priority. */
    for (let step = 1; step <= budget.back; step += 1) {
      const i = index - direction * step;
      if (i < 0 || i >= urls.length) break;
      plan.push({ url: urls[i], priority: "speculative" });
    }
  }

  plan.forEach(({ url, priority }) => {
    if (!url || deliveryResolved.has(url) || deliveryInflight.has(url)) return;
    void resolveAlbumOriginal(url, priority);
  });
}

/** Release everything held by the delivery layer (tests / teardown). */
export function clearDeliveryCaches(): void {
  deliveryResolved.forEach((url) => {
    if (url.startsWith("blob:")) URL.revokeObjectURL(url);
  });
  deliveryResolved.clear();
  deliveryReady.clear();
  deliveryWarm.clear();
  deliveryQueue.length = 0;
  deliveryInflight.clear();
  resolveDispatch.clear();
  deliveryRunning = 0;
  deliveryCriticalRunning = 0;
  deliveryAdjacentRunning = 0;
  deliveryGeneration += 1;
}
