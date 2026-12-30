import { useEffect, useRef, useState } from "react";
import {
  deliveryBudget,
  peekAlbumOriginal,
  resolveAlbumOriginal,
  subscribeAlbumOriginal,
} from "../utils/media";

/**
 * ALBUM ORIGINAL — the single tile primitive of the photography archive and the
 * film stills album.
 *
 * Displays ONLY the untouched master image. No compressed preview is ever
 * rendered here, and no bytes are modified: the original URL is the only
 * resource requested.
 *
 * Speed comes from delivery, not from altering the file:
 *
 *   • nothing is requested until the tile is within the adaptive lead distance
 *     (720 px by default, shorter on slow / data-saver connections);
 *   • every original goes through ONE shared scheduler in utils/media.ts which
 *     deduplicates requests, ranks them (critical → normal → speculative) and
 *     caps simultaneous downloads;
 *   • an image already fetched by predictive preloading is painted immediately
 *     from the in-memory registry;
 *   • the browser's own HTTP cache is the long-term store;
 *   • a failed request is never cached and is retried while the tile is visible.
 */

const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 3000;

export default function AlbumOriginal({
  photoId,
  src,
  alt,
  priority = false,
  preview,
  onLoaded,
  /** Called once with the delivered file's natural dimensions. */
  onDimensions,
}: {
  photoId: string;
  src: string;
  alt: string;
  priority?: boolean;
  /**
   * Optional baked preview (same photograph, already inlined in the document).
   * It is shown as the base layer while the untouched original streams in and
   * is replaced by the master the moment it loads. Never a substitute.
   */
  preview?: string;
  onLoaded?: () => void;
  /** (width, height) of the untouched original as delivered. */
  onDimensions?: (width: number, height: number) => void;
}) {
  const [display, setDisplay] = useState<string>(() => peekAlbumOriginal(src) ?? "");
  const [loaded, setLoaded] = useState<boolean>(() => Boolean(peekAlbumOriginal(src)));
  const ref = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const cancelled = useRef(false);
  const onLoadedRef = useRef(onLoaded);
  onLoadedRef.current = onLoaded;
  const retries = useRef(0);
  const retryTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    cancelled.current = false;
    retries.current = 0;
    const cached = peekAlbumOriginal(src);
    if (cached) {
      setDisplay(cached);
      setLoaded(true);
      return () => {
        cancelled.current = true;
      };
    }
    setDisplay("");
    setLoaded(false);

    const listener = (changed: string) => {
      if (cancelled.current || changed !== src) return;
      const url = peekAlbumOriginal(src);
      if (url) setDisplay(url);
    };
    const unsubscribe = subscribeAlbumOriginal(listener);

    const clearRetry = () => {
      if (retryTimer.current) {
        clearTimeout(retryTimer.current);
        retryTimer.current = null;
      }
    };

    /* Request the original. On failure the request is retried while the tile
       is still mounted; a failed speculative request never leaves a dead tile. */
    const request = () => {
      void resolveAlbumOriginal(src, priority ? "critical" : "normal").then((url) => {
        if (cancelled.current) return;
        if (url) {
          setDisplay(url);
          return;
        }
        if (retries.current >= MAX_RETRIES) return;
        retries.current += 1;
        clearRetry();
        retryTimer.current = setTimeout(() => {
          if (!cancelled.current) request();
        }, RETRY_DELAY_MS);
      });
    };

    const node = ref.current;
    const started = { current: false };
    const start = () => {
      if (started.current) return;
      started.current = true;
      request();
    };

    let observer: IntersectionObserver | null = null;
    if (priority || typeof IntersectionObserver === "undefined" || !node) {
      start();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            start();
          }
        },
        { rootMargin: deliveryBudget().rootMargin }
      );
      observer.observe(node);
    }

    return () => {
      cancelled.current = true;
      clearRetry();
      unsubscribe();
      observer?.disconnect();
    };
  }, [src, priority]);

  return (
    <span
      ref={ref}
      className={`album-original${loaded ? " is-loaded" : ""}`}
      data-photo={photoId}
    >
      {!loaded &&
        (preview ? (
          <img
            src={preview}
            alt=""
            aria-hidden
            className="album-original-preview"
            decoding="async"
            draggable={false}
          />
        ) : (
          <span className="album-original-skeleton" aria-hidden />
        ))}
      {display && (
        <img
          ref={imageRef}
          src={display}
          alt={alt}
          width={undefined}
          height={undefined}
          loading="eager"
          decoding="async"
          fetchPriority={priority ? "high" : "low"}
          draggable={false}
          onLoad={(event) => {
            setLoaded(true);
            onLoadedRef.current?.();
            const node = event.currentTarget;
            if (onDimensions && node.naturalWidth > 0) {
              onDimensions(node.naturalWidth, node.naturalHeight);
            }
          }}
          onError={() => {
            setDisplay("");
            setLoaded(false);
            /* A decode failure of a prefetched URL falls back to a retry. */
            if (retries.current < MAX_RETRIES) {
              retries.current += 1;
              if (retryTimer.current) clearTimeout(retryTimer.current);
              retryTimer.current = setTimeout(() => {
                if (cancelled.current) return;
                void resolveAlbumOriginal(src, "critical").then((url) => {
                  if (!cancelled.current && url) setDisplay(url);
                });
              }, RETRY_DELAY_MS);
            }
          }}
        />
      )}
    </span>
  );
}
