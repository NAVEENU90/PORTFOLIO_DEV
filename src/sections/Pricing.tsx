import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SectionHeading } from "../components/SectionHeading";
import { portfolioContent } from "../data/content";

export function Pricing() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="content-section pricing-section" id="pricing" aria-labelledby="pricing-title">
      <SectionHeading
        label={portfolioContent.ui.pricingLabel}
        title={portfolioContent.ui.pricingHeading}
        id="pricing-title"
      />
      <div className="pricing-grid">
        {portfolioContent.pricing.map((tier, index) => (
          <motion.article
            className="pricing-tier"
            key={tier.title}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pricing-topline">
              <span className="pricing-number">{String(index + 1).padStart(2, "0")}</span>
              <span>{tier.timeline}</span>
            </div>
            <h3>{tier.title}</h3>
            <p>{tier.description}</p>
            <div className="pricing-price">
              <span>{portfolioContent.ui.from}</span>
              <strong>{tier.price}</strong>
            </div>
            <ul className="feature-list">
              {tier.features.map((feature, featureIndex) => (
                <li key={`${feature}-${featureIndex}`}>
                  <ArrowUpRight size={12} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
