import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { FloatingTechStack } from "../components/FloatingTechStack";
import { portfolioContent } from "../data/content";

const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const featuredParallax = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 42],
  );
  const headlineSets = portfolioContent.ui.headlineSets;
  const activeHeadline = reduceMotion ? headlineSets[0] : headlineSets[headlineIndex];
  const headlineText = activeHeadline.join(" ");
  const activeStackLetter = activeHeadline[0][2];
  const headlinePrefix = activeHeadline[0].slice(0, 2);
  const headlineSuffix = `${activeHeadline[0].slice(3)} ${activeHeadline[1]}`;
  const headlineVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.035 },
    },
  };
  const headlineLetterVariants = {
    hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: reduceMotion ? 0 : 0.42, ease: easing },
    },
  };
  const detailVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easing } },
  };

  useEffect(() => {
    if (reduceMotion || headlineSets.length < 2) return;

    const interval = window.setInterval(() => {
      setHeadlineIndex((index) => (index + 1) % headlineSets.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [headlineSets.length, reduceMotion]);

  const splitHeadline = (text: string, keyPrefix: string) =>
    Array.from(text).map((character, index) => (
      <motion.span
        className="hero-split-char"
        key={`${keyPrefix}-${index}`}
        variants={headlineLetterVariants}
      >
        {character === " " ? "\u00a0" : character}
      </motion.span>
    ));

  return (
    <section
      ref={heroRef}
      className="hero section-frame"
      aria-labelledby="hero-title"
    >
      <div className="hero-intro">
        <motion.div
          className="hero-left"
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.12, delayChildren: 0.08 } },
          }}
        >
          <motion.div className="section-label" variants={detailVariants}>
            <span className="label-index">01</span>
            <span>{portfolioContent.ui.introductionLabel}</span>
          </motion.div>
          <motion.p className="hero-greeting" variants={detailVariants}>
            {portfolioContent.ui.heroGreeting}
          </motion.p>
          <motion.h1
            id="hero-title"
            className="hero-title"
            aria-label={headlineText}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={headlineVariants}
          >
            <span aria-hidden="true">
              {splitHeadline(headlinePrefix, "prefix")}
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  className="hero-variant-letter"
                  key={activeStackLetter}
                  initial={reduceMotion ? false : { opacity: 0, filter: "blur(8px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={reduceMotion ? undefined : { opacity: 0, filter: "blur(8px)" }}
                  transition={{ duration: reduceMotion ? 0 : 0.4, ease: easing }}
                >
                  {activeStackLetter}
                </motion.span>
              </AnimatePresence>
              {splitHeadline(headlineSuffix, "suffix")}
            </span>
          </motion.h1>
          <motion.p className="hero-tagline" variants={detailVariants}>
            {portfolioContent.identity.tagline}
          </motion.p>
          <motion.div className="hero-stack" variants={detailVariants}>
            <span className="hero-stack-label">{portfolioContent.ui.techStackLabel}</span>
            <ul aria-label={portfolioContent.ui.techStackLabel}>
              {portfolioContent.identity.techStack.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </motion.div>
          <motion.div className="hero-status" variants={detailVariants}>
            <span className="status-indicator" aria-hidden="true" />
            <span>{portfolioContent.ui.available}</span>
            <span className="status-divider">{portfolioContent.ui.statusSeparator}</span>
            <span>{portfolioContent.ui.basedIn}</span>
            <span>{portfolioContent.identity.city}</span>
            <span className="status-divider">{portfolioContent.ui.statusSeparator}</span>
            <span>{portfolioContent.identity.utcOffset}</span>
          </motion.div>
          <motion.a className="scroll-cue" href="#projects" variants={detailVariants}>
            <ArrowDown size={14} aria-hidden="true" />
            <span>{portfolioContent.ui.scrollCue}</span>
          </motion.a>
        </motion.div>

        <motion.div
          className="hero-featured"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.34, ease: easing }}
        >
          <motion.div className="hero-tech-visual" style={{ y: featuredParallax }}>
            <FloatingTechStack />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
