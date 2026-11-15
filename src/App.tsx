import { Header } from "./components/Header";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Pricing } from "./sections/Pricing";
import { Process } from "./sections/Process";
import { Projects } from "./sections/Projects";
import { Services } from "./sections/Services";
import { ScrollProgress } from "./components/ScrollProgress";
import { LoadingScreen } from "./components/LoadingScreen";
import { MouseEffect } from "./components/MouseEffect";
import { portfolioContent } from "./data/content";

export function App() {
  return (
    <>
      <LoadingScreen />
      <MouseEffect />
      <a className="skip-link" href="#main">
        <span>{portfolioContent.ui.skipToContent}</span>
      </a>
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Services />
        <Process />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
