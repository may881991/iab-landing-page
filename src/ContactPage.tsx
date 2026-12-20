import { useState } from "react";
import { SiteFooter, type NavigateHandler } from "./SiteFooter";

const interestOptions = [
  "Joining a Changemakers Lab",
  "Online courses (Learning Lab)",
  "Training for my organization",
  "Applying to Project Lab",
  "Partnership or funding",
  "Something else",
];

const pathways = [
  {
    kicker: "EXPLORE",
    title: "Changemakers Lab",
    description:
      "Join a hands-on gathering to team up on real community challenges.",
    path: "/changemakers-lab",
  },
  {
    kicker: "LEARN",
    title: "Learning Lab",
    description:
      "Explore Burmese online courses or tailored training for your team.",
    path: "/learning-lab",
  },
  {
    kicker: "BUILD",
    title: "Project Lab",
    description:
      "Apply for incubation, mentoring, validation, and funding support.",
    path: "/project-lab",
  },
];

export function ContactPage({ onNavigate }: { onNavigate: NavigateHandler }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [interest, setInterest] = useState(interestOptions[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <main id="main" className="subpage">
        <section className="about-band about-band-tint contact-page-band">
          <div className="about-shell contact-page-grid">
            <div className="contact-page-info">
              <p className="about-eyebrow">CONTACT US</p>
              <h1>Let&apos;s make a change together</h1>
              <p className="contact-page-lead">
                Whether you want to join a Lab, train your team, start a project
                with us, or partner and fund, we&apos;d love to hear from you.
              </p>

              <dl className="contact-details-list">
                <div>
                  <dt>EMAIL</dt>
                  <dd>
                    <a href="mailto:hello@yourdomain">[hello@yourdomain]</a>
                  </dd>
                </div>
                <div>
                  <dt>BASED IN</dt>
                  <dd>[CITY, COUNTRY]</dd>
                </div>
                <div>
                  <dt>FOLLOW</dt>
                  <dd className="contact-social-links">
                    <a href="#facebook" onClick={(e) => e.preventDefault()}>
                      [Facebook]
                    </a>
                    <span aria-hidden="true">·</span>
                    <a href="#linkedin" onClick={(e) => e.preventDefault()}>
                      [LinkedIn]
                    </a>
                    <span aria-hidden="true">·</span>
                    <a href="#instagram" onClick={(e) => e.preventDefault()}>
                      [Instagram]
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="contact-form-card">
              {submitted ? (
                <div className="contact-form-success" role="status">
                  <h2>Thank you for reaching out</h2>
                  <p>
                    We&apos;ve received your message about{" "}
                    <strong>{interest}</strong> and will get back to you at{" "}
                    <strong>{email}</strong> soon.
                  </p>
                  <button
                    type="button"
                    className="subpage-btn subpage-btn-navy"
                    onClick={() => {
                      setFullName("");
                      setEmail("");
                      setOrganization("");
                      setInterest(interestOptions[0]);
                      setMessage("");
                      setSubmitted(false);
                    }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-form-row">
                    <div className="form-field">
                      <label htmlFor="contact-full-name">Full name</label>
                      <input
                        id="contact-full-name"
                        name="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="contact-email">Email</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-organization">
                      Organization (optional)
                    </label>
                    <input
                      id="contact-organization"
                      name="organization"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-interest">
                      I&apos;m interested in
                    </label>
                    <select
                      id="contact-interest"
                      name="interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                    >
                      {interestOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="subpage-btn subpage-btn-navy contact-submit-btn"
                    >
                      Send message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        <section className="about-band about-band-white" aria-label="Explore our labs">
          <div className="about-shell pathways-grid">
            {pathways.map((item) => (
              <a
                key={item.kicker}
                className="pathway-card"
                href={item.path}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(item.path);
                }}
              >
                <p className="pathway-kicker">{item.kicker}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </a>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </>
  );
}
