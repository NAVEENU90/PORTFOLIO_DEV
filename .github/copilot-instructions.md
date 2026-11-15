# Project rules

Stack: Vite + React + TypeScript, Tailwind CSS v4 (@tailwindcss/vite), Framer Motion (`motion` package, import from "motion/react"), Lenis smooth scroll, lucide-react, @fontsource/jetbrains-mono.

Design language:
- Dark, near-black bg with faint green tint, subtle grid texture. Tokens as CSS variables:
  bg #090b09, surface #0e110e, line #1f241f, text #e8ebe6, muted #7d857b, accent lime #c8ff2e.
- Monospace everywhere (JetBrains Mono). Lowercase UI copy.
- Section labels are tiny, tracked-out, "label / sublabel" style (e.g. "about / developer").
- Blueprint feel: 1px borders dividing cells. No rounded cards, no shadows.
- Lime accent used sparingly: status dots, hover borders, main CTA.

Code rules:
- All text content lives in src/data/content.ts with clearly marked placeholders. Never hardcode copy in components.
- Sections in src/sections, shared UI in src/components, hooks in src/hooks. Keep files small.
- Animations: easing [0.22, 1, 0.36, 1], 0.5-0.9s, no bouncy springs. Respect prefers-reduced-motion.
- Semantic HTML, visible focus states, alt text, responsive down to 360px.
- Do not copy any name, text, logo, email or images from the reference site. Recreate layout and style only.