import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type { PointerEvent } from "react";
import { ProjectMockup } from "./ProjectMockup";

type ProjectImageProps = {
  image: string;
  title: string;
  stack: readonly string[];
  variant: number;
};

export function ProjectImage({ image, title, stack, variant }: ProjectImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const hasProjectImage = !image.startsWith("[");
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 160, damping: 22, mass: 0.4 });
  const springRotateY = useSpring(rotateY, { stiffness: 160, damping: 22, mass: 0.4 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateX.set(-y * 7);
    rotateY.set(x * 7);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className="project-image-frame" ref={ref}>
      <motion.div
        className="project-image-parallax"
        style={{ y: reduceMotion || hasProjectImage ? 0 : parallaxY }}
      >
        <motion.div
          className="project-image-scale"
          variants={{ hover: { scale: hasProjectImage ? 1 : 1.04 } }}
          style={{
            rotateX: hasProjectImage ? 0 : springRotateX,
            rotateY: hasProjectImage ? 0 : springRotateY,
          }}
          onPointerMove={hasProjectImage ? undefined : handlePointerMove}
          onPointerLeave={hasProjectImage ? undefined : resetTilt}
        >
          <ProjectMockup image={image} title={title} stack={stack} variant={variant} />
        </motion.div>
      </motion.div>
    </div>
  );
}
