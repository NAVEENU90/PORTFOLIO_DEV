import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useCountUp } from "../hooks/useCountUp";
import { SectionHeading } from "../components/SectionHeading";
import { portfolioContent } from "../data/content";

export function About() {
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-10%" });
  const reduceMotion = useReducedMotion();

  return (
    <section className="content-section about-section" id="about" aria-labelledby="about-title">
      <SectionHeading
        label={portfolioContent.ui.aboutLabel}
        title={portfolioContent.ui.aboutHeading}
        id="about-title"
      />
      <div className="about-grid">
        <motion.div
          className="about-main"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3>{portfolioContent.about.statement}</h3>
          <p>{portfolioContent.about.paragraph}</p>
        </motion.div>
        <div className="about-stats" ref={statsRef} aria-label={portfolioContent.ui.aboutHeading}>
          {portfolioContent.about.stats.map((stat) => (
            <div className="stat-cell" key={stat.label}>
              <CountedStat
                value={stat.value}
                active={statsInView ?? false}
                reducedMotion={reduceMotion ?? false}
              />
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <div className="about-mark" role="img" aria-label={portfolioContent.about.logoLabel}>
          <span className="about-mark-shape" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function CountedStat({
  value,
  active,
  reducedMotion,
}: {
  value: string;
  active: boolean;
  reducedMotion: boolean;
}) {
  const count = useCountUp(value, active);

  if (!count) {
    return <strong>{value}</strong>;
  }

  return (
    <motion.strong
      initial={reducedMotion ? false : { opacity: 0.55 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0 : 0.4 }}
    >
      {count}
    </motion.strong>
  );
}
