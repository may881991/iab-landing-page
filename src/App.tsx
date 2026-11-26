import { useState } from "react";

const programs = [
  {
    number: "01",
    label: "DISCOVER",
    title: "Changemakers Lab",
    description:
      "Turn a community challenge into a thoughtful, sustainable social enterprise.",
    link: "Explore the lab",
    artwork: "discover",
  },
  {
    number: "02",
    label: "LEARN",
    title: "Learning Lab",
    description:
      "Build real-world skills through practical learning and peer-led mentorship.",
    link: "Find your next step",
    artwork: "learn",
  },
  {
    number: "03",
    label: "BUILD",
    title: "Project Lab",
    description:
      "Put promising ideas to work with resources, partnerships, and ongoing support.",
    link: "Make it happen",
    artwork: "build",
  },
];

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="IAB home">
      <svg className="brand-mark" viewBox="0 0 44 48" aria-hidden="true">
        <path d="M3 16C3 7 11 2 24 2v35H3V16Z" fill="currentColor" />
        <path d="M41 8C31 20 22 22 12 25v21c17-2 29-11 29-24V8Z" fill="#F23625" />
      </svg>
      <span>IAB</span>
    </a>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-photo" role="img" aria-label="Hero photo: changemakers at work">
      <span>[Hero photo: changemakers at work]</span>
    </div>
  );
}

function ProgramArtwork({ type }: { type: string }) {
  if (type === "discover") {
    return (
      <div className="program-artwork artwork-discover" aria-hidden="true">
        <span className="orbit orbit-one" />
        <span className="orbit orbit-two" />
        <span className="orbit-core">01</span>
      </div>
    );
  }
  if (type === "learn") {
    return (
      <div className="program-artwork artwork-learn" aria-hidden="true">
        <span className="book book-one" />
        <span className="book book-two" />
        <span className="book book-three" />
        <span className="book-spark">✳</span>
      </div>
    );
  }
  return (
    <div className="program-artwork artwork-build" aria-hidden="true">
      <span className="build-sun" />
      <span className="build-hill hill-one" />
      <span className="build-hill hill-two" />
      <span className="build-stem" />
      <span className="build-leaf leaf-one" />
      <span className="build-leaf leaf-two" />
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="nav-wrap">
          <Logo />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav
            className={`primary-nav${menuOpen ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            <a className="nav-link is-active" href="#home" onClick={closeMenu}>Home</a>
            <a className="nav-link" href="#about" onClick={closeMenu}>About Us</a>
            <a className="nav-link" href="#changemakers" onClick={closeMenu}>Changemakers Lab</a>
            <a className="nav-link" href="#learning" onClick={closeMenu}>Learning Lab</a>
            <a className="nav-link" href="#project" onClick={closeMenu}>Project Lab</a>
            <a className="nav-link" href="#impact" onClick={closeMenu}>Impact</a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              Contact Us <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero page-shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow burmese" lang="my">အတူတကွ ပြောင်းလဲမှုကို ဖန်တီးကြပါစို့</p>
            <h1>Start small. Grow big.<br /><span>Towards self-reliant<br />change.</span></h1>
            <p className="hero-description">
              A regional social innovation platform empowering marginalized
              communities through social entrepreneurship education, livelihood
              support, and strategic partnerships.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#programs">
                Start your journey <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-outline" href="#contact">Work with us</a>
            </div>
          </div>
          <HeroArtwork />
          <div className="hero-swoosh" aria-hidden="true" />
        </section>

        <section className="intro-section page-shell" id="about">
          <div className="section-kicker"><span>01</span> WHO WE ARE</div>
          <div className="intro-content">
            <h2>Big change begins<br />with <span>local ideas.</span></h2>
            <div className="intro-text">
              <p>
                We believe every community has the creativity and determination
                to shape its own future. IAB works alongside local changemakers
                to turn that potential into practical, lasting solutions.
              </p>
              <a className="text-link" href="#contact">Get to know us <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>

        <section className="program-section" id="programs">
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <div className="section-kicker"><span>02</span> HOW WE WORK</div>
                <h2>Ideas into <span>action.</span></h2>
              </div>
              <p>We connect people with the tools, knowledge, and support to make their ideas work.</p>
            </div>
            <div className="program-grid">
              {programs.map((program) => (
                <article
                  className={`program-card card-${program.artwork}`}
                  id={program.artwork === "discover" ? "changemakers" : program.artwork === "learn" ? "learning" : "project"}
                  key={program.number}
                >
                  <div className="card-top">
                    <span>{program.number} / {program.label}</span>
                    <span className="card-symbol" aria-hidden="true">↗</span>
                  </div>
                  <ProgramArtwork type={program.artwork} />
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <a href="#contact">{program.link} <span aria-hidden="true">↗</span></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="impact-section page-shell" id="impact">
          <div className="impact-heading">
            <div className="section-kicker"><span>03</span> THE DIFFERENCE WE MAKE</div>
            <h2>Progress is a<br /><span>shared effort.</span></h2>
            <p>
              We measure success by the confidence, connections, and
              opportunities communities build for themselves.
            </p>
          </div>
          <div className="impact-numbers">
            <div className="impact-stat"><strong>Local</strong><p>ideas shaped<br />by communities</p></div>
            <div className="impact-stat"><strong>Practical</strong><p>skills that turn<br />ideas into action</p></div>
            <div className="impact-stat"><strong>Lasting</strong><p>change built<br />to grow over time</p></div>
            <span className="impact-star" aria-hidden="true">✳</span>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner page-shell">
            <div>
              <p className="eyebrow">YOUR IDEA HAS A PLACE HERE</p>
              <h2>Ready to grow<br />something <span>good?</span></h2>
            </div>
            <a className="button button-light" href="mailto:hello@iab.org">
              Let’s talk <span aria-hidden="true">↗</span>
            </a>
            <div className="contact-decoration" aria-hidden="true">✳</div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-shell">
        <Logo />
        <p>Local ideas. Lasting change.</p>
        <span className="copyright">© {new Date().getFullYear()} IAB. Made for communities.</span>
      </footer>
    </>
  );
}

export default App;
