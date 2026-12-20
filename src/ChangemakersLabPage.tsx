import { SiteFooter, type NavigateHandler } from "./SiteFooter";

const labSteps = [
  {
    number: "01",
    title: "Get the challenge",
    description:
      "Start with a real community problem and the people it affects.",
  },
  {
    number: "02",
    title: "Team up",
    description:
      "Work with people from different regions and backgrounds.",
  },
  {
    number: "03",
    title: "Build & pitch",
    description:
      "Shape a small, practical solution and share it with mentors.",
  },
];

export function ChangemakersLabPage({
  onNavigate,
}: {
  onNavigate: NavigateHandler;
}) {
  return (
    <>
      <main id="main" className="subpage">
        <section className="subpage-hero-band subpage-hero-red">
          <div className="about-shell subpage-hero">
            <div className="subpage-hero-copy">
              <p className="subpage-eyebrow">EXPLORE · CHANGEMAKERS LAB</p>
              <h1>Your first step towards making a change</h1>
              <p className="subpage-hero-description">
                A recurring, hands-on gathering where young people from
                different regions and backgrounds team up to build real
                community projects.
              </p>
              <div className="subpage-hero-actions">
                <a className="subpage-btn subpage-btn-white-red" href="#next-lab">
                  Register for the next Lab
                </a>
                <a className="subpage-btn subpage-btn-outline-light" href="#how-a-lab-works">
                  How it works
                </a>
              </div>
            </div>
            <div
              className="subpage-photo subpage-photo-red"
              role="img"
              aria-label="Photo: teams at a Lab event"
            >
              <span>[Photo: teams at a Lab event]</span>
            </div>
          </div>
        </section>

        <section className="about-band about-band-white" aria-labelledby="who-its-for-heading">
          <div className="about-shell split-intro-grid">
            <div>
              <p className="about-eyebrow">WHO IT&apos;S FOR</p>
              <h2 className="split-intro-title" id="who-its-for-heading">
                For anyone who wants to start, but doesn&apos;t know where
              </h2>
            </div>
            <div className="split-intro-copy">
              <p>
                No experience needed. Bring a problem you care about, and
                you&apos;ll leave with a team, a first idea you&apos;ve tested,
                and a clear next step.
              </p>
              <p>
                You&apos;ll see that people like you can do this, and
                you&apos;ll find a community to keep going with.
              </p>
            </div>
          </div>
        </section>

        <section
          className="about-band about-band-tint"
          id="how-a-lab-works"
          aria-labelledby="how-lab-works-heading"
        >
          <div className="about-shell">
            <h2 className="about-section-title" id="how-lab-works-heading">
              How a Lab works
            </h2>
            <div className="lab-steps-grid">
              {labSteps.map((step) => (
                <article className="lab-step-card" key={step.number}>
                  <span className="lab-step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
              <article className="lab-step-card lab-step-card-wide">
                <span className="lab-step-number">04</span>
                <h3>Keep going</h3>
                <p>
                  Continue into the{" "}
                  <a
                    className="inline-page-link"
                    href="/learning-lab"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate("/learning-lab");
                    }}
                  >
                    Learning Lab
                  </a>{" "}
                  or{" "}
                  <a
                    className="inline-page-link"
                    href="/project-lab"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate("/project-lab");
                    }}
                  >
                    Project Lab
                  </a>
                  .
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="next-lab-band" id="next-lab" aria-labelledby="next-lab-heading">
          <div className="about-shell next-lab-inner">
            <div>
              <p className="subpage-eyebrow">NEXT LAB</p>
              <h2 id="next-lab-heading">[Lab theme or challenge name]</h2>
              <p className="next-lab-meta">
                [DATE] · [LOCATION / ONLINE] · Free to join
              </p>
            </div>
            <a
              className="subpage-btn subpage-btn-red"
              href="/contact"
              onClick={(event) => {
                event.preventDefault();
                onNavigate("/contact");
              }}
            >
              Save my spot
            </a>
          </div>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} separated />
    </>
  );
}
