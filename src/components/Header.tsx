import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { MagneticLink } from "./MagneticLink";
import { portfolioContent } from "../data/content";

const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Header() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightTheme, setLightTheme] = useState(
    () => window.localStorage.getItem("portfolio-theme") === "light",
  );
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let previousY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      if (Math.abs(currentY - previousY) > 6) {
        setHidden(currentY > previousY && currentY > 100);
        previousY = currentY;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light-theme", lightTheme);
    window.localStorage.setItem("portfolio-theme", lightTheme ? "light" : "dark");
  }, [lightTheme]);

  const toggleMenu = () => setMenuOpen((open) => !open);
  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      className={`site-header${hidden ? " is-hidden" : ""}`}
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.35, ease: easing }}
    >
      <div className="header-inner">
        <a className="brand" href="#main" aria-label={portfolioContent.ui.logoLabel} onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true" />
          <span>{portfolioContent.identity.name}</span>
        </a>

        <nav className="desktop-nav" aria-label={portfolioContent.ui.navigationLabel}>
          {portfolioContent.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <MagneticLink className="offer-badge" href="#contact">
            <span>{portfolioContent.ui.orderOffer}</span>
            <strong>{portfolioContent.ui.discount}</strong>
          </MagneticLink>
          <button
            className="theme-toggle icon-button"
            type="button"
            aria-label={portfolioContent.ui.themeToggleLabel}
            aria-pressed={lightTheme}
            onClick={() => setLightTheme((theme) => !theme)}
          >
            {lightTheme ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button
            className="menu-toggle icon-button"
            type="button"
            aria-label={portfolioContent.ui.mobileMenuLabel}
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            aria-label={portfolioContent.ui.navigationLabel}
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: easing }}
          >
            {portfolioContent.navigation.map((item, index) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                <span>0{index + 1}</span>
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
