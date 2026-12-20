import type React from "react";

export type NavigateHandler = (path: string, hash?: string) => void;

export function SiteFooter({
  onNavigate,
  separated = false,
}: {
  onNavigate: NavigateHandler;
  separated?: boolean;
}) {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string,
  ) => {
    event.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <footer className={`about-footer${separated ? " about-footer-separated" : ""}`}>
      <div className="about-shell">
        <div className="about-footer-top">
          <div className="about-footer-brand">
            <a
              className="about-footer-logo"
              href="/"
              onClick={(event) => handleLinkClick(event, "/")}
              aria-label="Impact Across Border home"
            >
              <svg className="brand-mark" viewBox="0 0 44 48" aria-hidden="true">
                <path d="M3 16C3 7 11 2 24 2v35H3V16Z" fill="#ffffff" />
                <path
                  d="M41 8C31 20 22 22 12 25v21c17-2 29-11 29-24V8Z"
                  fill="rgba(255, 255, 255, 0.72)"
                />
              </svg>
              <span>Impact Across Border</span>
            </a>
            <p>Towards self-reliant change.</p>
          </div>
          <nav className="about-footer-nav" aria-label="Footer navigation">
            <a
              href="/about"
              onClick={(event) => handleLinkClick(event, "/about")}
            >
              About Us
            </a>
            <a
              href="/changemakers-lab"
              onClick={(event) => handleLinkClick(event, "/changemakers-lab")}
            >
              Changemakers Lab
            </a>
            <a
              href="/learning-lab"
              onClick={(event) => handleLinkClick(event, "/learning-lab")}
            >
              Learning Lab
            </a>
            <a
              href="/project-lab"
              onClick={(event) => handleLinkClick(event, "/project-lab")}
            >
              Project Lab
            </a>
            <a
              href="/impact"
              onClick={(event) => handleLinkClick(event, "/impact")}
            >
              Impact
            </a>
            <a
              href="/contact"
              onClick={(event) => handleLinkClick(event, "/contact")}
            >
              Contact Us
            </a>
          </nav>
        </div>
        <div className="about-footer-bottom">
          <span>© 2026 Impact Across Border</span>
          <div className="about-footer-socials">
            <a href="mailto:hello@iab.org">[EMAIL]</a>
            <span aria-hidden="true">·</span>
            <a href="#facebook" onClick={(event) => event.preventDefault()}>
              [FACEBOOK]
            </a>
            <span aria-hidden="true">·</span>
            <a href="#linkedin" onClick={(event) => event.preventDefault()}>
              [LINKEDIN]
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
