import { SiteFooter, type NavigateHandler } from "./SiteFooter";

const benefits = [
  {
    accent: "red",
    title: "Expert mentoring",
    description: "One-to-one guidance from practitioners.",
    wide: false,
  },
  {
    accent: "red",
    title: "Validation",
    description: "Test assumptions, pilot, and learn from real users.",
    wide: false,
  },
  {
    accent: "navy",
    title: "Business model",
    description: "Build a model that can sustain your impact.",
    wide: false,
  },
  {
    accent: "navy",
    title: "Networks & funding",
    description: "Microgrants, partners and investor introductions.",
    wide: true,
  },
];

const levels = [
  {
    level: "LEVEL 1",
    title: "Explorer",
    description: "Awareness and mindset. Brand new, no experience needed.",
  },
  {
    level: "LEVEL 2",
    title: "Builder",
    description: "Foundational skills, problem validation and ideation.",
  },
  {
    level: "LEVEL 3",
    title: "Innovator",
    description: "Mentorship, hypothesis testing and piloting.",
  },
  {
    level: "LEVEL 4",
    title: "Leader",
    description: "Growth, sustainability and investment readiness.",
  },
];

const showcaseProjects = [
  {
    id: "project-1",
    title: "[Project name]",
    meta: "[Cohort #] · [Focus area]",
  },
  {
    id: "project-2",
    title: "[Project name]",
    meta: "[Cohort #] · [Focus area]",
  },
  {
    id: "project-3",
    title: "[Project name]",
    meta: "[Cohort #] · [Focus area]",
  },
];

export function ProjectLabPage({
  onNavigate,
}: {
  onNavigate: NavigateHandler;
}) {
  return (
    <>
      <main id="main" className="subpage">
        <section className="subpage-hero-band subpage-hero-black">
          <div className="about-shell subpage-hero">
            <div className="subpage-hero-copy">
              <p className="subpage-eyebrow">BUILD · PROJECT LAB</p>
              <h1>From a project you&apos;ve started to a venture that lasts</h1>
              <p className="subpage-hero-description">
                Incubation for emerging changemakers and social entrepreneurs:
                expert mentoring, validation, business-model support, and access
                to networks and funding.
              </p>
              <div className="subpage-hero-actions">
                <a
                  className="subpage-btn subpage-btn-red"
                  href="/contact"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate("/contact");
                  }}
                >
                  Apply for [Cohort 3]
                </a>
                <span className="hero-deadline-note">
                  Applications close [DATE]
                </span>
              </div>
            </div>
            <div
              className="subpage-photo subpage-photo-dark"
              role="img"
              aria-label="Photo: founders with mentors"
            >
              <span>[Photo: founders with mentors]</span>
            </div>
          </div>
        </section>

        <section className="about-band about-band-white" aria-labelledby="what-you-get-heading">
          <div className="about-shell">
            <h2 className="about-section-title" id="what-you-get-heading">
              What you get
            </h2>
            <p className="section-subtitle">
              Not another generic introduction. Support from people with real
              operating experience, who stay until it works.
            </p>
            <div className="benefits-grid">
              {benefits.map((item) => (
                <article
                  className={`accent-card accent-card-tinted accent-card-${item.accent}${item.wide ? " accent-card-wide" : ""}`}
                  key={item.title}
                >
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-band about-band-tint" aria-labelledby="find-your-level-heading">
          <div className="about-shell">
            <h2 className="about-section-title" id="find-your-level-heading">
              Find your level
            </h2>
            <p className="section-subtitle">
              One open application places you where you are, so you get the
              support you actually need.
            </p>
            <div className="levels-grid">
              {levels.map((item) => (
                <article className="level-card" key={item.level}>
                  <p className="level-kicker">{item.level}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-band about-band-white" aria-labelledby="projects-built-heading">
          <div className="about-shell">
            <h2 className="about-section-title" id="projects-built-heading">
              Projects built here
            </h2>
            <div className="projects-showcase-grid">
              {showcaseProjects.map((project) => (
                <article className="project-showcase-card" key={project.id}>
                  <div
                    className="about-photo project-showcase-photo"
                    role="img"
                    aria-label="Project photo placeholder"
                  >
                    <span>[Project photo]</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.meta}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </>
  );
}
