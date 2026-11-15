import { useEffect } from "react";
import { useMotionValue, useReducedMotion, type MotionValue } from "motion/react";

export function useCountUp(target: string, active: boolean): MotionValue<string> | null {
  const reduceMotion = useReducedMotion();
  const match = /^(\d+)(.*)$/.exec(target);
  const value = useMotionValue(match ? `0${match[2]}` : target);

  useEffect(() => {
    if (!match || !active) return;

    const end = Number(match[1]);
    const suffix = match[2];
    if (reduceMotion) {
      value.set(`${end}${suffix}`);
      return;
    }

    const duration = 900;
    let frame = 0;
    let startTime: number | undefined;

    const tick = (time: number) => {
      startTime ??= time;
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      value.set(`${Math.round(end * eased)}${suffix}`);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, reduceMotion, target, value]);

  return match ? value : null;
}
