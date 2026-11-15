import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SectionHeading } from "../components/SectionHeading";
import { portfolioContent } from "../data/content";

export function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="content-section services-section" id="services" aria-labelledby="services-title">
      <SectionHeading
        label={portfolioContent.ui.servicesLabel}
        title={portfolioContent.ui.servicesHeading}
        id="services-title"
      />
      <div className="services-grid">
        {portfolioContent.services.map((service, index) => (
          <motion.article
            className="service-cell"
            key={service.title}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul className="feature-list">
              {service.items.map((item, itemIndex) => (
                <li key={`${item}-${itemIndex}`}>
                  <ArrowUpRight size={12} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
