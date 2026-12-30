import { motion } from "framer-motion";

const E: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * METACARD — film slate metadata panel, bottom-left of the hero.
 *
 * The label used to read "Now Filming", which was inaccurate: Delusion of
 * Negation is a finished film. It now reads "Latest project" with a completed
 * status and links to that film's chapter. The design is the approved slate
 * panel, with a restrained hover response (accent rule fills, card lifts, CTA
 * arrow travels).
 *
 * Hidden below md to protect the portrait and the mobile composition.
 */
export default function MetaCard() {
  return (
    <motion.a
      href="#delusion-of-negation"
      aria-label="Latest projects — Delusion of Negation, short film, 2026, completed. View the filmography chapter."
      className="meta-card hidden md:block"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.9, duration: 1.2, ease: E }}
      style={{
        position: "absolute",
        bottom: "clamp(1.5rem, 3vh, 2.5rem)",
        left: "var(--gutter)",
        zIndex: 30,
        width: "clamp(172px, 13.5vw, 212px)",
        pointerEvents: "auto",
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div className="meta-card-inner">
        {/* Accent tab */}
        <span className="meta-accent" aria-hidden />

        {/* Label */}
        <div className="meta-label">Latest projects</div>

        {/* Film-strip mark — the official poster lives in its featured slot */}
        <div style={{ margin: "0.65rem 0", display: "flex", justifyContent: "center" }}>
          <svg
            viewBox="0 0 72 44"
            className="meta-strip"
            style={{ width: 56, height: 34, color: "rgba(238,243,250,0.65)" }}
            aria-hidden
          >
            <rect x="2" y="5" width="68" height="34" fill="none" stroke="currentColor" strokeWidth="1" />
            {Array.from({ length: 7 }).map((_, i) => (
              <rect key={`t${i}`} className="meta-perf" x={6 + i * 9} y="7" width="5" height="5" fill="currentColor" fillOpacity="0.5" />
            ))}
            {Array.from({ length: 7 }).map((_, i) => (
              <rect key={`b${i}`} className="meta-perf" x={6 + i * 9} y="32" width="5" height="5" fill="currentColor" fillOpacity="0.5" />
            ))}
            <rect x="16" y="16" width="40" height="12" fill="none" stroke="currentColor" strokeWidth="0.7" />
          </svg>
        </div>

        {/* Project */}
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "0.9rem",
            lineHeight: 1.3,
            color: "var(--ink)",
          }}
        >
          Delusion of Negation
        </div>
        <div
          className="font-mono mt-1 text-[9px] uppercase"
          style={{ letterSpacing: "0.2em", color: "var(--muted)" }}
        >
          Short film · 2026
        </div>

        {/* Status — a finished film, not one in production */}
        <div className="meta-status">
          <span className="meta-status-dot" aria-hidden />
          Completed
          <span className="meta-status-sep" aria-hidden>·</span>
          Director &amp; Screenwriter
        </div>

        {/* CTA */}
        <div className="meta-cta">
          View project <span className="meta-cta-arrow" aria-hidden>→</span>
        </div>

        {/* Studio mark */}
        <div className="meta-studio">
          <svg viewBox="0 0 16 16" style={{ width: 12, height: 12, color: "var(--accent)" }} fill="currentColor" aria-hidden>
            <polygon points="8,1 10,6 15,6 11,9 13,14 8,11 3,14 5,9 1,6 6,6" />
          </svg>
          <span className="font-mono text-[9px] uppercase" style={{ letterSpacing: "0.2em", color: "var(--ink-dim)", lineHeight: 1.4 }}>
            SB Studio<br />Est. MMXVIII
          </span>
        </div>
      </div>
    </motion.a>
  );
}
