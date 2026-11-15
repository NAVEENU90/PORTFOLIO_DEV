import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { MagneticLink } from "../components/MagneticLink";
import { ProjectImage } from "../components/ProjectImage";
import { SectionHeading } from "../components/SectionHeading";
import { portfolioContent } from "../data/content";

export function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
      <SectionHeading
        label={portfolioContent.ui.projectsLabel}
        title={portfolioContent.ui.projectsHeading}
        id="projects-title"
      />
      <div className="project-list">
        {portfolioContent.projects.map((project, index) => (
          <motion.article
            className="project-row"
            key={project.id}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover="hover"
            variants={{ hover: { borderColor: "var(--accent)" } }}
          >
            <div className="project-info">
              <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
              <div className="project-copy">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tag-list" aria-label={project.stack.join(", ")}>
                  {project.stack.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <MagneticLink href={project.href} target="_blank" rel="noreferrer">
                    {portfolioContent.ui.liveLink}
                    <motion.span variants={{ hover: { x: 2, y: -2 } }}>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </motion.span>
                  </MagneticLink>
                  <MagneticLink href={project.githubHref} target="_blank" rel="noreferrer">
                    {portfolioContent.ui.github}
                    <motion.span variants={{ hover: { x: 2, y: -2 } }}>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </motion.span>
                  </MagneticLink>
                </div>
              </div>
            </div>
            <a
              className="project-image-cell"
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${portfolioContent.ui.liveLink}: ${project.title}`}
            >
              <ProjectImage
                image={project.image}
                title={project.title}
                stack={project.stack}
                variant={index}
              />
            </a>
            <motion.span
              className="project-row-rule"
              aria-hidden="true"
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.article>
        ))}
      </div>
    </section>
  );
}
