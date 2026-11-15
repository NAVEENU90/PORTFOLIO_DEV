import { useEffect, useRef, useState } from "react";
import {
  siAngular,
  siCss,
  siExpress,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNodedotjs,
  siReact,
  siTypescript,
} from "simple-icons";
import { motion, useInView, useReducedMotion } from "motion/react";
import { portfolioContent } from "../data/content";

const stackIcons = {
  MongoDB: siMongodb,
  Express: siExpress,
  React: siReact,
  "Node.js": siNodedotjs,
  TypeScript: siTypescript,
  Angular: siAngular,
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  SQL: siMysql,
};

const positions = [
  { left: "6%", top: "12%" },
  { left: "25%", top: "19%" },
  { left: "46%", top: "8%" },
  { left: "69%", top: "17%" },
  { left: "89%", top: "11%" },
  { left: "8%", top: "69%" },
  { left: "27%", top: "77%" },
  { left: "49%", top: "82%" },
  { left: "71%", top: "76%" },
  { left: "89%", top: "66%" },
];

export function FloatingTechStack() {
  const fieldRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(fieldRef);
  const reduceMotion = useReducedMotion();
  const technologies = portfolioContent.identity.floatingTechStack;
  const [glowingIcons, setGlowingIcons] = useState<number[]>([]);

  useEffect(() => {
    if (reduceMotion || technologies.length < 2) {
      setGlowingIcons([]);
      return;
    }

    const selectPair = () => {
      const first = Math.floor(Math.random() * technologies.length);
      let second = Math.floor(Math.random() * (technologies.length - 1));
      if (second >= first) second += 1;
      setGlowingIcons([first, second]);
    };

    selectPair();
    const interval = window.setInterval(selectPair, 3000);
    return () => window.clearInterval(interval);
  }, [reduceMotion, technologies.length]);

  return (
    <div
      ref={fieldRef}
      className="hero-stack-cloud"
      role="list"
      aria-label={portfolioContent.ui.techStackLabel}
    >
      {technologies.map((technology, index) => {
        const icon = stackIcons[technology];
        const position = positions[index];
        const isFloating = isInView && !reduceMotion;

        return (
          <motion.div
            key={technology}
            className={`floating-tech-item${glowingIcons.includes(index) ? " is-glowing" : ""}`}
            role="listitem"
            aria-label={technology}
            style={position}
            animate={
              isFloating
                ? { y: [0, -10, 0], x: [0, 3, -2, 0], rotate: [0, index % 2 ? 2 : -2, 0] }
                : { y: 0, x: 0, rotate: 0 }
            }
            transition={
              isFloating
                ? { duration: 4 + index * 0.45, repeat: Infinity, ease: "easeInOut", delay: index * 0.16 }
                : { duration: 0.25 }
            }
            whileHover={reduceMotion ? undefined : { scale: 1.06 }}
          >
            <span className="floating-tech-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={icon.path} />
              </svg>
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
