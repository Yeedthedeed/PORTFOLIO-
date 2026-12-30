import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import DevelopReveal from "./DevelopReveal";
import ChapterGeometry from "./ChapterGeometry";
import { dur, delay, ease, prefersReducedMotion } from "../motion";
import { ABOUT_COPY, IDENTITY } from "../data/personalIdentity";

const E = ease.out;

/**
 * ABOUT — concise, professional, evidence-led (Phase 00/01 reconciliation).
 *
 * Four blocks only: a short introduction, a professional profile, selected
 * experience and education with training. Every role, date, institution and
 * qualification comes from the owner's verified background; no award, client,
 * festival, commission, employer or credit has been invented. Interpretive
 * language has been removed — the section now states what he does.
 */
export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const y2 = useTransform(scrollYProgress, [0, 1], [24, -10]);
  const reduce = prefersReducedMotion();

  return (
    <section
      ref={ref}
      id="about"
      aria-labelledby="about-title"
      className="about-section"
      style={{
        position: "relative",
        zIndex: 10,
        padding: "clamp(4rem,8vw,8rem) var(--gutter)",
        overflow: "hidden",
      }}
    >
      <ChapterGeometry preset="profile" />
      <div className="about-grid">
        {/* ── Left: identity, education, training, counts ─────────── */}
        <motion.div style={{ y: reduce ? 0 : y1 }}>
          <div className="about-eyebrow">
            <span aria-hidden className="about-rule" />
            {ABOUT_COPY.eyebrow}
          </div>

          <h2 id="about-title" className="about-title">
            <DevelopReveal as="span">
              I write the film, light it, and{" "}
              <em>finish its colour</em>.
            </DevelopReveal>
          </h2>

          <p className="about-signature">{IDENTITY.location}</p>

          <div className="about-facts">
            <p className="eyebrow about-facts-label">Who</p>
            <p className="about-fact-name">{IDENTITY.name}</p>
            <p className="about-fact-roles">{IDENTITY.descriptor}</p>
          </div>

          <div className="about-facts">
            <p className="eyebrow about-facts-label">Education</p>
            {IDENTITY.education.map((entry) => (
              <div className="about-study" key={entry.school}>
                <p className="about-study-title">{entry.title}</p>
                <p className="about-study-meta">
                  {entry.field} · {entry.school}
                </p>
                <p className="about-study-years">{entry.years}</p>
              </div>
            ))}
          </div>

          <div className="about-facts">
            <p className="eyebrow about-facts-label">Training &amp; certificates</p>
            {IDENTITY.certificates.map((entry) => (
              <div className="about-study" key={entry.title}>
                <p className="about-study-title">{entry.title}</p>
                <p className="about-study-meta">
                  {entry.field} · {entry.school}
                </p>
                <p className="about-study-years">
                  {entry.place} · {entry.years}
                </p>
              </div>
            ))}
          </div>

          <div className="about-stats">
            {ABOUT_COPY.stats.map((s) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: reduce ? 0.001 : dur.reveal, ease: E }}
              >
                <div className="about-stat-number">{s.n}</div>
                <div className="about-stat-label">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Right: introduction, profile, selected experience ───── */}
        <motion.div className="about-editorial" style={{ y: reduce ? 0 : y2 }}>
          <p className="about-lede">{ABOUT_COPY.lede}</p>

          {ABOUT_COPY.profile.map((paragraph, i) => (
            <motion.p
              className="about-profile-paragraph"
              key={i}
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                delay: delay(i),
                duration: reduce ? 0.001 : dur.reveal,
                ease: E,
              }}
            >
              {paragraph}
            </motion.p>
          ))}

          <div className="about-experience">
            <p className="eyebrow about-facts-label">Selected experience</p>
            <ol className="about-role-list">
              {IDENTITY.experience.map((role, i) => (
                <motion.li
                  className="about-role"
                  key={`${role.role}-${role.period}`}
                  initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{
                    delay: delay(i),
                    duration: reduce ? 0.001 : dur.reveal,
                    ease: E,
                  }}
                >
                  <div className="about-role-head">
                    <p className="about-role-title">{role.role}</p>
                    <p className="about-role-period">{role.period}</p>
                  </div>
                  <p className="about-role-org">{role.org}</p>
                  {role.href && (
                    <a className="about-role-link" href={role.href}>
                      {role.linkLabel}
                      <span aria-hidden>→</span>
                    </a>
                  )}
                  <ul className="about-role-points">
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </motion.li>
              ))}
            </ol>
          </div>

          <div className="about-closing">
            <p className="about-closing-line">{ABOUT_COPY.closing}</p>
            <a className="about-closing-link" href="#contact">
              Contact <span aria-hidden>→</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
