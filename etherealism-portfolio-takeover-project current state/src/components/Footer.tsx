import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ChapterGeometry from "./ChapterGeometry";
import ContactOrbit from "./ContactOrbit";
import { dur, delay, ease, prefersReducedMotion } from "../motion";
import {
  CONTACT_COPY,
  FOOTER_COPY,
  IDENTITY,
} from "../data/personalIdentity";

const E = ease.out;

/**
 * CONTACT / FOOTER — "The Communication Orbit"
 *
 * The final scene of ETHEREALISM, not a separate microsite. It keeps the
 * chapter's id, geometry, blue field, Fraunces headline and motion tokens.
 *
 * Replaced: three placeholder @ilianvoss.com addresses, four generic social
 * homepage links, the unverified "Cinematographer · DOP" descriptor.
 * Now: one owner-supplied email, four verified destinations with real URLs,
 * a signature, existing navigation and an explicit availability line.
 * No destination is rendered unless its URL was supplied and verified.
 */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.6], [0.96, 1]);
  const reduce = prefersReducedMotion();

  return (
    <footer
      ref={ref}
      id="contact"
      className="contact-section"
      style={{
        position: "relative",
        zIndex: 10,
        overflow: "hidden",
        padding: "clamp(4rem,8vw,8rem) var(--gutter) clamp(2rem,4vw,3.5rem)",
      }}
    >
      <ChapterGeometry preset="contact" />
      <div className="contact-inner">
        <motion.div
          className="contact-eyebrow"
          initial={{ opacity: 0, y: reduce ? 0 : 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: reduce ? 0.001 : dur.reveal, ease: E }}
        >
          <span aria-hidden className="about-rule" />
          {CONTACT_COPY.eyebrow}
        </motion.div>

        <motion.div style={{ scale: reduce ? 1 : scale, transformOrigin: "bottom left" }}>
          <h2 className="contact-title">
            Let's <em>shoot</em>!
          </h2>
        </motion.div>

        <motion.p
          className="contact-invitation"
          initial={{ opacity: 0, y: reduce ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ delay: delay(1), duration: reduce ? 0.001 : dur.reveal, ease: E }}
        >
          {CONTACT_COPY.invitation}
        </motion.p>

        {/* The interactive communication system. */}
        <ContactOrbit />

        <div className="contact-availability">
          <div>
            <p className="eyebrow about-facts-label">{CONTACT_COPY.availabilityTitle}</p>
            <p className="contact-availability-value">{CONTACT_COPY.availability}</p>
          </div>
          <div>
            <p className="eyebrow about-facts-label">Write to</p>
            <a className="contact-availability-value" href={`mailto:${IDENTITY.email}`}>
              {IDENTITY.email}
            </a>
          </div>
        </div>

        {/* Closing signature — typographic, not a fabricated handwritten mark. */}
        <div className="contact-closing">
          <p className="contact-closing-line">{CONTACT_COPY.closing}</p>
          <p className="contact-signature">{FOOTER_COPY.signature}</p>
          <p className="contact-signoff">
            {FOOTER_COPY.name} <span aria-hidden>·</span> {FOOTER_COPY.descriptor}
          </p>
        </div>

        {/* Existing navigation, kept as plain links. */}
        <nav className="contact-nav" aria-label="Footer navigation">
          {FOOTER_COPY.nav.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="contact-legal">
          {[FOOTER_COPY.copyright, FOOTER_COPY.volume].map((text) => (
            <span key={text}>{text}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
