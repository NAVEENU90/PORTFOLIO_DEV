import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export function MouseEffect() {
  const effectRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const effect = effectRef.current;
    if (!effect || reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let pointerX = -1000;
    let pointerY = -1000;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame) return;

      frame = requestAnimationFrame(() => {
        effect.style.setProperty("--pointer-x", `${pointerX}px`);
        effect.style.setProperty("--pointer-y", `${pointerY}px`);
        frame = 0;
      });
    };

    const hideEffect = () => {
      pointerX = -1000;
      pointerY = -1000;
      effect.style.setProperty("--pointer-x", "-1000px");
      effect.style.setProperty("--pointer-y", "-1000px");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", hideEffect);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", hideEffect);
    };
  }, [reduceMotion]);

  return <div ref={effectRef} className="mouse-effect" aria-hidden="true" />;
}
