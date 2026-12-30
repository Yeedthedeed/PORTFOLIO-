import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CONTACT_COPY,
  ENABLED_DESTINATIONS,
  type ContactIcon,
} from "../data/personalIdentity";
import { dur, delay, prefersReducedMotion } from "../motion";

/**
 * THE COMMUNICATION ORBIT — Phase 07
 *
 * A small collection of communication instruments inside ETHEREALISM's own
 * optical language. No 3D library, no external icon set, no raster assets:
 * four original inline-SVG objects share one stroke weight, one sapphire edge
 * light and one warm interior detail.
 *
 * Motion: calm at rest; a small lift, rotation and light response on hover or
 * keyboard focus; a deliberate press; a smooth return. Staggered entrance on
 * viewport entry. Reduced motion removes all transforms and delays.
 *
 * Every destination is a real semantic link with a permanently visible label,
 * description and action — nothing essential is hidden behind hover.
 */

/* App-logo tiles. Each icon is an original vector approximation of the
   destination's public app mark — drawn here, no external assets — sized as
   a small squircle inside the site's optical ring. Interaction: the glyph
   reacts on hover/focus (flap lifts, lens closes, bubble breathes, dots
   spread). All motion is CSS-driven and disabled under reduced motion. */

const STROKE = "rgba(169, 187, 208, 0.72)";

function AppIcon({ kind }: { kind: ContactIcon }) {
  if (kind === "envelope") {
    /* Mail — an envelope with a four-colour M. */
    return (
      <svg className="orbit-instrument app-tile app-tile--mail" viewBox="0 0 64 64" role="presentation" focusable="false">
        <rect x="5" y="5" width="54" height="54" rx="15" fill="#F7F8FC" />
        <g className="app-part">
          <path d="M14 46 V25" stroke="#4285F4" strokeWidth="4.4" strokeLinecap="round" />
          <path d="M50 46 V25" stroke="#34A853" strokeWidth="4.4" strokeLinecap="round" />
          <path className="app-flap" d="M14 25 L32 39 L50 25" fill="none" stroke="#EA4335" strokeWidth="4.4" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M14 46 L23 38.5" stroke="#FBBC04" strokeWidth="4.4" strokeLinecap="round" />
        </g>
      </svg>
    );
  }
  if (kind === "aperture") {
    /* Instagram — gradient squircle, camera outline, lens and flash dot. */
    return (
      <svg className="orbit-instrument app-tile app-tile--instagram" viewBox="0 0 64 64" role="presentation" focusable="false">
        <defs>
          <linearGradient id="orbit-ig" x1="0.05" y1="0.95" x2="0.95" y2="0.05">
            <stop offset="0" stopColor="#FEDA75" />
            <stop offset="0.28" stopColor="#FA7E1E" />
            <stop offset="0.58" stopColor="#D62976" />
            <stop offset="0.82" stopColor="#962FBF" />
            <stop offset="1" stopColor="#4F5BD5" />
          </linearGradient>
        </defs>
        <rect x="5" y="5" width="54" height="54" rx="15" fill="url(#orbit-ig)" />
        <g className="app-part">
          <rect x="17" y="17" width="30" height="30" rx="9" fill="none" stroke="#fff" strokeWidth="3" />
          <circle className="app-lens" cx="32" cy="32" r="7.4" fill="none" stroke="#fff" strokeWidth="3" />
          <circle className="app-dot" cx="41.4" cy="22.6" r="2.1" fill="#fff" />
        </g>
        <circle className="app-flash" cx="32" cy="32" r="10" fill="none" stroke="#fff" strokeWidth="1.4" />
      </svg>
    );
  }
  if (kind === "message") {
    /* WhatsApp — green squircle, white speech bubble, handset cut-out. */
    return (
      <svg className="orbit-instrument app-tile app-tile--whatsapp" viewBox="0 0 64 64" role="presentation" focusable="false">
        <defs>
          <linearGradient id="orbit-wa" x1="0.1" y1="0.05" x2="0.9" y2="0.95">
            <stop offset="0" stopColor="#5BE07A" />
            <stop offset="1" stopColor="#0E9E6A" />
          </linearGradient>
        </defs>
        <rect x="5" y="5" width="54" height="54" rx="15" fill="url(#orbit-wa)" />
        <g className="app-part">
          <path
            className="app-bubble"
            d="M32 14.5 C22.9 14.5 15.6 21.5 15.6 30.2 C15.6 33.6 16.7 36.8 18.7 39.4 L16 48.4 L25.3 45.6 C27.4 46.5 29.6 47 32 47 C41.1 47 48.4 40 48.4 31.3 C48.4 22.6 41.1 14.5 32 14.5 Z"
            fill="#fff"
          />
          <path
            className="app-handset"
            d="M26.4 25.4 C26 24.8 25.7 24.8 25.2 24.8 L24.2 24.8 C23.7 24.8 22.9 25.5 22.9 26.7 C22.9 30.3 27.2 38.2 35.6 40.1 C38 40.6 39.2 40 39.7 39.3 C40.1 38.8 40.3 37.2 39.7 36.6 C39.2 36.1 37.6 35.4 37 35.2 C36.4 35 36 35 35.7 35.5 L35 36.5 C34.7 36.9 34.3 36.9 33.7 36.6 C31.4 35.2 29.6 33.3 28.7 31 C28.4 30.4 28.5 30 28.9 29.7 L29.6 28.8 C29.9 28.3 29.8 26.4 29.3 25.6 Z"
            fill="#0E8F60"
          />
        </g>
      </svg>
    );
  }
  if (kind === "frames") {
    /* Letterboxd — dark squircle, three overlapping film dots. */
    return (
      <svg className="orbit-instrument app-tile app-tile--letterboxd" viewBox="0 0 64 64" role="presentation" focusable="false">
        <rect x="5" y="5" width="54" height="54" rx="15" fill="#14181C" />
        <rect x="5" y="5" width="54" height="54" rx="15" fill="none" stroke="rgba(255,255,255,0.08)" />
        <g className="app-part">
          <circle className="app-lb app-lb--o" cx="22" cy="32" r="9" fill="#FF8000" />
          <circle className="app-lb app-lb--g" cx="32" cy="32" r="9" fill="#00E054" />
          <circle className="app-lb app-lb--b" cx="42" cy="32" r="9" fill="#40BCF4" />
        </g>
      </svg>
    );
  }
  /* GitHub / generic node — retained for future verified destinations. */
  return (
    <svg className="orbit-instrument app-tile app-tile--node" viewBox="0 0 64 64" role="presentation" focusable="false">
      <rect x="5" y="5" width="54" height="54" rx="15" fill="#0D1117" />
      <g className="app-part" fill="none" stroke={STROKE} strokeWidth="1.6">
        <circle cx="23" cy="32" r="4.2" stroke="#7EC4FF" />
        <circle cx="42" cy="22" r="4.2" />
        <circle cx="42" cy="42" r="4.2" stroke="#E58359" />
        <path d="M27 31 L38 23 M27 33 L38 41" />
      </g>
    </svg>
  );
}

export default function ContactOrbit() {
  const reduce = prefersReducedMotion();
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    []
  );

  const email = ENABLED_DESTINATIONS.find((d) => d.kind === "email");

  const copyAddress = useCallback(async () => {
    if (!email) return;
    if (resetTimer.current) clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(email.address);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      /* Clipboard permission denied — the address is always visible to select. */
      setCopied(false);
      setCopyFailed(true);
    }
    resetTimer.current = setTimeout(() => {
      setCopied(false);
      setCopyFailed(false);
    }, 2400);
  }, [email]);

  return (
    <div className="orbit-wrap">
      <div className="orbit-head">
        <p className="eyebrow orbit-eyebrow">{CONTACT_COPY.orbitLabel}</p>
        <p className="orbit-note">
          Four instruments. One address book. Choose whichever fits the
          conversation.
        </p>
      </div>

      <ul className="orbit-track">
        {ENABLED_DESTINATIONS.map((d, i) => (
          <motion.li
            key={d.id}
            className="orbit-slot"
            initial={{ opacity: 0, y: reduce ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              delay: delay(i),
              duration: reduce ? 0.001 : dur.reveal,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <a
              className="orbit-node"
              href={d.href}
              aria-label={d.ariaLabel}
              {...(d.kind === "external" || d.kind === "chat"
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              <span className="orbit-object">
                <AppIcon kind={d.icon} />
              </span>
              <span className="orbit-copy">
                <span className="orbit-label">{d.label}</span>
                <span className="orbit-description">{d.description}</span>
                <span className="orbit-microcopy">{d.microcopy}</span>
                <span className="orbit-action">
                  {d.action}
                  <span aria-hidden> ↗</span>
                </span>
              </span>
            </a>
          </motion.li>
        ))}
      </ul>

      <div className="orbit-primary">
        <div>
          <p className="eyebrow orbit-eyebrow">{CONTACT_COPY.primaryLabel}</p>
          {email && (
            <a className="orbit-address" href={email.href}>
              {email.address}
            </a>
          )}
        </div>
        <div className="orbit-copy-group">
          <button
            type="button"
            className="orbit-copy-button"
            onClick={copyAddress}
            aria-label={CONTACT_COPY.copyLabel}
          >
            {copied ? CONTACT_COPY.copiedLabel : CONTACT_COPY.copyLabel}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied
              ? CONTACT_COPY.copiedLabel
              : copyFailed
                ? CONTACT_COPY.copyFailedLabel
                : ""}
          </span>
          {copyFailed && (
            <span className="orbit-copy-hint">{CONTACT_COPY.copyFailedLabel}</span>
          )}
        </div>
      </div>
    </div>
  );
}
