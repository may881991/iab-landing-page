import { SiteFooter, type NavigateHandler } from "./SiteFooter";

const values = [
  {
    title: "Say what's real",
    description:
      "We only claim what we can stand behind. The real numbers, the real story, the real reason, even when it's smaller or messier than we'd like.",
  },
  {
    title: "Stay until it works",
    description:
      "We don't hand someone a course and walk away. We stay connected through the messy middle, until the project, the livelihood or the partnership actually works.",
  },
  {
    title: "Make it transparent",
    description:
      "We show how IAB works on the inside: where the money comes from, where it goes, how decisions and selections are made, and how impact is measured.",
  },
];

const arms = [
  {
    accent: "red",
    title: "Changemaker arm",
    description:
      "Develops people and ideas through the Changemakers Lab, Learning Lab, incubation, mentorship, and funding and network support.",
  },
  {
    accent: "navy",
    title: "Commercial arm",
    description:
      "Works with organizations through consulting, training, facilitation, creative storytelling, program design and partnerships.",
  },
];

const team = [
  {
    name: "Wint Nandar Aung",
    role: "Co-founder & Program Lead",
  },
  {
    name: "Aung Kyaw Thant",
    role: "Co-founder",
  },
  {
    name: "[Name]",
    role: "Advisor",
  },
  {
    name: "[Name]",
    role: "Advisor",
  },
];

export function AboutPage({ onNavigate }: { onNavigate: NavigateHandler }) {
  return (
    <>
      <main id="main" className="about-page">
        <section className="about-hero-band">
          <div className="about-shell about-hero">
            <div className="about-hero-copy">
              <p className="about-eyebrow">ABOUT US</p>
              <h1>
                Lasting change happens when people have the power to solve their
                own challenges
              </h1>
              <p className="about-hero-description">
                Impact Across Border (IAB) is a social impact organization
                working to create positive change in a world increasingly
                fragmented by conflict and inequality. We support communities
                through social entrepreneurship and social business, helping
                people build stronger, fairer, and more self-reliant
                communities.
              </p>
            </div>
            <div
              className="about-photo about-hero-photo"
              role="img"
              aria-label="Photo: team and community"
            >
              <span>[Photo: team / community]</span>
            </div>
          </div>
          <div className="about-red-ribbon" aria-hidden="true" />
        </section>

        <section className="about-band about-band-white" aria-label="Vision and Mission">
          <div className="about-shell vision-mission-grid">
            <article className="statement-card statement-vision">
              <p className="statement-label">VISION</p>
              <p className="statement-body">
                A future where people have the agency and capability to build
                their own pathways out of exclusion, creating opportunity that
                extends to their families and communities.
              </p>
            </article>
            <article className="statement-card statement-mission">
              <p className="statement-label">MISSION</p>
              <p className="statement-body">
                We equip changemakers with the skills, networks and support to
                build their own solutions to create change.
              </p>
            </article>
          </div>
        </section>

        <section className="about-band about-band-tint" aria-labelledby="tagline-heading">
          <div className="about-shell tagline-grid">
            <div className="tagline-lead">
              <p className="about-eyebrow">OUR TAGLINE</p>
              <h2 id="tagline-heading">Towards self-reliant change</h2>
              <p className="tagline-burmese" lang="my">
                ကိုယ်ထူကိုယ်ထ ပြောင်းလဲမှုများဆီသို့
              </p>
              <p className="tagline-motto">
                Grit moves you forward.
                <br />
                Resilience keeps you going.
              </p>
            </div>
            <div className="tagline-copy">
              <p>
                &ldquo;Towards Self-Reliant Change&rdquo; expresses the belief
                that meaningful change should not depend entirely on someone
                else stepping in to make it happen. It is about recognizing our
                own ability, resources, and responsibility to take the first
                step, solve problems, and create progress from within.
              </p>
              <p>
                Self-reliance here does not mean doing everything alone. It
                means building the confidence, skills, and ownership needed to
                lead change ourselves, while working with others to make that
                change stronger, more sustainable, and lasting.
              </p>
              <p className="tagline-copy-burmese" lang="my">
                &ldquo;ကိုယ်ထူကိုယ်ထ ပြောင်းလဲမှုများဆီသို့&rdquo; ဆိုတာ
                ပြောင်းလဲမှုကို တစ်စုံတစ်ယောက်ဆီက
                စောင့်မျှော်နေခြင်းမဟုတ်ဘဲ၊ ကိုယ်တိုင်စတင်ဖန်တီးနိုင်တယ်ဆိုတဲ့
                ယုံကြည်ချက်ကို ကိုယ်စားပြုပါတယ်။ ကိုယ့်မှာရှိတဲ့
                အရင်းအမြစ်၊ အရည်အချင်းနဲ့ အခွင့်အလမ်းတွေကို အသုံးချပြီး၊
                ကိုယ့်ဘဝ၊ ကိုယ့်အသိုင်းအဝိုင်းနဲ့ ကိုယ့်ပတ်ဝန်းကျင်အတွက်
                အဓိပ္ပါယ်ရှိတဲ့ ပြောင်းလဲမှုတွေကို
                ကိုယ်တိုင်ဦးဆောင်ဖန်တီးသွားဖို့ ဖြစ်ပါတယ်။
              </p>
            </div>
          </div>
        </section>

        <section className="about-band about-band-white" aria-labelledby="values-heading">
          <div className="about-shell">
            <h2 className="about-section-title" id="values-heading">
              Our values
            </h2>
            <div className="values-grid">
              {values.map((value) => (
                <article className="value-card" key={value.title}>
                  <div
                    className="about-photo value-photo"
                    role="img"
                    aria-label={`${value.title} illustration placeholder`}
                  >
                    <span>[Image]</span>
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-band about-band-tint" aria-labelledby="ecosystem-heading">
          <div className="about-shell">
            <h2 className="about-section-title" id="ecosystem-heading">
              One ecosystem, two arms
            </h2>
            <p className="ecosystem-subtitle">
              Our commercial work keeps our changemaker programs sustainable,
              and our programs keep our services grounded in real practice.
            </p>
            <div className="arms-grid">
              {arms.map((arm) => (
                <article
                  className={`arm-card arm-card-${arm.accent}`}
                  key={arm.title}
                >
                  <h3>{arm.title}</h3>
                  <p>{arm.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-band about-band-white" aria-labelledby="team-heading">
          <div className="about-shell">
            <h2 className="about-section-title" id="team-heading">
              Our team
            </h2>
            <div className="team-grid">
              {team.map((member, index) => (
                <article className="team-card" key={`${member.name}-${index}`}>
                  <div
                    className="about-photo team-photo"
                    role="img"
                    aria-label={`Photo of ${member.name}`}
                  >
                    <span>[Photo]</span>
                  </div>
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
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
