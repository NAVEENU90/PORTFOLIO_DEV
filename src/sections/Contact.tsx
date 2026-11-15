import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ContactModal } from "../components/ContactModal";
import { MagneticButton } from "../components/MagneticButton";
import { portfolioContent } from "../data/content";

export function Contact() {
  const reduceMotion = useReducedMotion();
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
      <motion.span
        className="section-label"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {portfolioContent.ui.contactLabel}
      </motion.span>
      <motion.h2
        id="contact-title"
        initial={reduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {portfolioContent.ui.contactHeading}
      </motion.h2>
      <div className="contact-bottom">
        <p>{portfolioContent.contact.description}</p>
        <MagneticButton
          className="contact-cta"
          type="button"
          onClick={() => setContactOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={contactOpen}
        >
          {portfolioContent.ui.letsTalk}
          <ArrowUpRight size={18} aria-hidden="true" />
        </MagneticButton>
        <nav className="social-links" aria-label={portfolioContent.ui.socialLinksLabel}>
          {portfolioContent.identity.socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
              {social.label}
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </section>
  );
}
