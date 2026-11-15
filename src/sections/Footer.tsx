import { ArrowUp } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { portfolioContent } from "../data/content";

export function Footer() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.footer
      className="site-footer"
      initial={reduceMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: reduceMotion ? 0 : 0.6 }}
    >
      <a className="footer-brand" href="#main" aria-label={portfolioContent.ui.logoLabel}>
        <span className="brand-mark" aria-hidden="true" />
        <span>{portfolioContent.identity.name}</span>
      </a>
      <span className="footer-copyright">
        {portfolioContent.ui.copyright} {new Date().getFullYear()} {portfolioContent.identity.name}
      </span>
      <a className="back-to-top" href="#main">
        {portfolioContent.ui.backToTop}
        <ArrowUp size={13} aria-hidden="true" />
      </a>
    </motion.footer>
  );
}
