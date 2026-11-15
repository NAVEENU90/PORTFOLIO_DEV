import { portfolioContent } from "../data/content";

type ProjectMockupProps = {
  image: string;
  title: string;
  stack: readonly string[];
  variant?: number;
};

export function ProjectMockup({ image, title, stack, variant = 0 }: ProjectMockupProps) {
  const hasProjectImage = !image.startsWith("[");

  return (
    <div className="project-window" data-variant={variant % 6}>
      <div className="window-chrome">
        <div className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span>{portfolioContent.ui.windowLabel}</span>
        <span className="window-controls" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div
        className={`mockup-screen${hasProjectImage ? " has-project-image" : ""}`}
        role="img"
        aria-label={`${portfolioContent.ui.projectPreview}: ${title}`}
      >
        {hasProjectImage ? (
          <img className="mockup-screenshot" src={image} alt="" loading="lazy" />
        ) : (
          <div className="mockup-content">
            <div className="mockup-topline">
              <span className="mockup-symbol" aria-hidden="true" />
              <span className="mockup-nav-lines" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className="mockup-center">
              <div className="mockup-copy" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="mockup-visual" aria-hidden="true">
                <div className="visual-orbit" />
                <div className="visual-panel">
                  <div />
                  <div />
                  <div />
                  <div />
                </div>
              </div>
            </div>
            <div className="mockup-footer">
              {stack.slice(0, 3).map((item) => (
                <span key={item}>{item}</span>
              ))}
              <span className="mockup-footer-line" aria-hidden="true" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
