import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { portfolioContent } from "../data/content";

const minimumLoadingTime = 900;
const maximumLoadingTime = 4000;
const splitDuration = 0.72;
const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const startedAt = performance.now();
    let finishTimeout: number | undefined;
    let exitTimeout: number | undefined;
    let finished = false;
    let hidden = false;
    let disposed = false;

    const hide = () => {
      if (hidden || disposed) return;
      hidden = true;
      setVisible(false);
      exitTimeout = window.setTimeout(() => setMounted(false), splitDuration * 1000);
    };

    const finish = async () => {
      if (finished) return;
      finished = true;
      await document.fonts.ready;
      if (disposed || hidden) return;
      const remaining = Math.max(0, minimumLoadingTime - (performance.now() - startedAt));
      finishTimeout = window.setTimeout(hide, remaining);
    };

    const handleLoad = () => void finish();
    const fallbackTimeout = window.setTimeout(hide, maximumLoadingTime);
    if (document.readyState === "complete") {
      void finish();
    } else {
      window.addEventListener("load", handleLoad, { once: true });
    }

    return () => {
      disposed = true;
      window.clearTimeout(fallbackTimeout);
      if (finishTimeout !== undefined) window.clearTimeout(finishTimeout);
      if (exitTimeout !== undefined) window.clearTimeout(exitTimeout);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div className={`loading-screen${visible ? "" : " is-leaving"}`} aria-hidden={!visible}>
      <motion.div
        className="loading-curtain loading-curtain-left"
        aria-hidden="true"
        initial={false}
        animate={{ x: visible ? "0%" : "-100%" }}
        transition={{ duration: reduceMotion ? 0 : splitDuration, ease: easing }}
      />
      <motion.div
        className="loading-curtain loading-curtain-right"
        aria-hidden="true"
        initial={false}
        animate={{ x: visible ? "0%" : "100%" }}
        transition={{ duration: reduceMotion ? 0 : splitDuration, ease: easing }}
      />
      <motion.div
        className="loading-content"
        role="status"
        aria-live="polite"
        aria-label={portfolioContent.ui.loadingLabel}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -6 }}
        transition={{ duration: reduceMotion ? 0 : 0.3, ease: easing }}
      >
        <span className="loading-name">{portfolioContent.identity.name}</span>
        <span className="loading-message">{portfolioContent.ui.loadingMessage}</span>
      </motion.div>
    </div>
  );
}
