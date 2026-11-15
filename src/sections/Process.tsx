import { motion, useReducedMotion } from "motion/react";
import { SectionHeading } from "../components/SectionHeading";
import { portfolioContent } from "../data/content";

export function Process() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="content-section process-section" aria-labelledby="process-title">
      <SectionHeading
        label={portfolioContent.ui.processLabel}
        title={portfolioContent.ui.processHeading}
        id="process-title"
      />
      <ol className="process-grid">
        {portfolioContent.process.map((step, index) => (
          <motion.li
            className="process-step"
            key={step.title}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="process-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
