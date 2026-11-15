import { motion, useReducedMotion } from "motion/react";

type SectionHeadingProps = {
  label: string;
  title: string;
  id: string;
};

const revealViewport = { once: true, margin: "-10%" as const };

export function SectionHeading({ label, title, id }: SectionHeadingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="section-heading">
      <motion.span
        className="section-label"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={revealViewport}
        transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {label}
      </motion.span>
      <h2 id={id}>{title}</h2>
      <motion.span
        className="section-rule"
        aria-hidden="true"
        initial={reduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={revealViewport}
        transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
