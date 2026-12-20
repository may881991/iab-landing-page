import { SiteFooter, type NavigateHandler } from "./SiteFooter";

const impactStats = [
  {
    value: "2",
    label: "cohorts completed",
  },
  {
    value: "$5,000",
    label: "earned from training and services, reinvested in programs",
  },
  {
    value: "[#]",
    label: "changemakers trained",
  },
  {
    value: "[#]",
    label: "people reached through alumni",
  },
];

const fundingBreakdown = [
  { label: "Earned income", value: "[%]" },
  { label: "Grants & donations", value: "[%]" },
];

export function ImpactPage({ onNavigate }: { onNavigate: NavigateHandler }) {
  return (
    <>
      <main id="main" className="subpage">
        <section className="about-band about-band-tint impact-page-hero">
          <div className="about-shell">
            <p className="about-eyebrow">OUR IMPACT</p>
            <h1 className="impact-page-title">
              The real numbers, the real stories
            </h1>
            <p className="section-subtitle">
              We only claim what we can stand behind. When one person builds
              their own path, the opportunity extends to their family and
              community.
            </p>

            <div className="impact-metrics-grid">
              {impactStats.map((stat, index) => (
                <div className="impact-metric" key={index}>
                  <strong>{stat.value}</strong>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about-band about-band-white" aria-labelledby="stories-heading">
          <div className="about-shell">
            <h2 className="about-section-title" id="stories-heading">
              Stories of change
            </h2>
            <div className="stories-grid">
              <article className="story-card story-card-with-portrait">
                <div
                  className="about-photo story-portrait"
                  role="img"
                  aria-label="Portrait placeholder"
                >
                  <span>[Portrait]</span>
                </div>
                <div className="story-quote-panel">
                  <blockquote>
                    &ldquo;[Quote from an alumna about what changed for
                    her]&rdquo;
                  </blockquote>
                  <p className="story-attribution">[Name], Cohort [#]</p>
                </div>
              </article>

              <article className="story-card story-card-quote-only">
                <div className="story-quote-panel">
                  <blockquote>
                    &ldquo;[Quote from a partner or mentor]&rdquo;
                  </blockquote>
                  <p className="story-attribution">[Name], [Organization]</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="subpage-hero-band subpage-hero-black" aria-labelledby="series-heading">
          <div className="about-shell subpage-hero series-hero">
            <div className="subpage-hero-copy">
              <p className="subpage-eyebrow">STORY SERIES</p>
              <h2 className="series-title" id="series-heading">
                Cross-Border Stories
              </h2>
              <p className="subpage-hero-description">
                Films, animation, and real founder journeys spotlighting
                changemakers from our community.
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
                  Watch the series
                </a>
              </div>
            </div>
            <div
              className="subpage-photo subpage-photo-dark series-video-thumb"
              role="img"
              aria-label="Video thumbnail placeholder"
            >
              <span>[Video thumbnail]</span>
            </div>
          </div>
        </section>

        <section className="about-band about-band-tint" aria-labelledby="transparent-heading">
          <div className="about-shell transparency-grid">
            <div>
              <p className="about-eyebrow">MAKE IT TRANSPARENT</p>
              <h2 className="split-intro-title" id="transparent-heading">
                Where the money comes from, and where it goes
              </h2>
              <p className="transparency-description">
                We fund our changemaker programs with revenue from our client
                work, and we show the numbers.
              </p>
            </div>

            <div className="transparency-right">
              <div className="funding-rows">
                {fundingBreakdown.map((item) => (
                  <div className="funding-row" key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
              <a
                className="subpage-btn subpage-btn-navy"
                href="/contact"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate("/contact");
                }}
              >
                Download our impact report
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </>
  );
}
