import { useState } from "react";
import { SiteFooter, type NavigateHandler } from "./SiteFooter";

const courseFilters = [
  "All courses",
  "Foundation",
  "Advanced",
  "Social Entrepreneurship",
  "Enterprising Skills",
  "Creative Storytelling",
] as const;

const courses = [
  {
    id: "course-1",
    level: "FOUNDATION",
    title: "[Course title]",
    meta: "[#] lessons · Burmese · Certificate",
    price: "[PRICE]",
    tags: ["Foundation", "Social Entrepreneurship"],
  },
  {
    id: "course-2",
    level: "FOUNDATION",
    title: "[Course title]",
    meta: "[#] lessons · Burmese · Certificate",
    price: "[PRICE]",
    tags: ["Foundation", "Enterprising Skills"],
  },
  {
    id: "course-3",
    level: "ADVANCED",
    title: "[Course title]",
    meta: "[#] lessons · Burmese · Certificate",
    price: "[PRICE]",
    tags: ["Advanced", "Creative Storytelling"],
  },
];

const trainingModes = [
  {
    accent: "navy",
    title: "Online",
    description:
      "Live virtual sessions plus self-paced modules for distributed teams.",
  },
  {
    accent: "red",
    title: "In person",
    description: "Facilitated workshops at your location or ours.",
  },
  {
    accent: "black",
    title: "Hybrid",
    description:
      "In-person workshops combined with online follow-up and coaching.",
  },
];

const trainingTopics = [
  "Social entrepreneurship",
  "Design thinking",
  "Enterprising skills",
  "Project management",
  "Financial planning",
  "[Custom topic]",
];

export function LearningLabPage({
  onNavigate,
}: {
  onNavigate: NavigateHandler;
}) {
  const [activeFilter, setActiveFilter] = useState<string>("All courses");

  const visibleCourses =
    activeFilter === "All courses"
      ? courses
      : courses.filter((course) => course.tags.includes(activeFilter));

  return (
    <>
      <main id="main" className="subpage">
        <section className="subpage-hero-band subpage-hero-navy">
          <div className="about-shell subpage-hero">
            <div className="subpage-hero-copy">
              <p className="subpage-eyebrow">LEARN · LEARNING LAB</p>
              <h1>
                Practical skills for social impact, taught from real practice
              </h1>
              <p className="subpage-hero-description">
                Online courses for changemakers, and professional training
                packages for organizations, delivered online, in person, or
                hybrid.
              </p>
              <div className="subpage-hero-actions">
                <a className="subpage-btn subpage-btn-red" href="#online-courses">
                  Browse courses
                </a>
                <a
                  className="subpage-btn subpage-btn-outline-light"
                  href="#for-organizations"
                >
                  Training for organizations
                </a>
              </div>
            </div>
            <div
              className="subpage-photo subpage-photo-navy"
              role="img"
              aria-label="Image: learners and training session"
            >
              <span>[Image: learners / training session]</span>
            </div>
          </div>
        </section>

        <section
          className="about-band about-band-white"
          id="online-courses"
          aria-labelledby="online-courses-heading"
        >
          <div className="about-shell">
            <p className="about-eyebrow">FOR CHANGEMAKERS</p>
            <h2 className="about-section-title" id="online-courses-heading">
              Online courses
            </h2>
            <p className="section-subtitle">
              Start with a foundation pathway or go deeper with advanced
              courses. Content in Burmese, with a certificate on completion.
            </p>

            <div className="filter-pills" role="tablist" aria-label="Course categories">
              {courseFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={`filter-pill${activeFilter === filter ? " is-active" : ""}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="courses-grid">
              {visibleCourses.map((course) => (
                <article className="course-card" key={course.id}>
                  <div
                    className="about-photo course-thumb"
                    role="img"
                    aria-label="Course thumbnail placeholder"
                  >
                    <span>[Course thumbnail]</span>
                  </div>
                  <div className="course-body">
                    <p className="course-level">{course.level}</p>
                    <h3>{course.title}</h3>
                    <p className="course-meta">{course.meta}</p>
                    <div className="course-footer">
                      <span className="course-price">{course.price}</span>
                      <a
                        className="course-enroll-btn"
                        href="/contact"
                        onClick={(event) => {
                          event.preventDefault();
                          onNavigate("/contact");
                        }}
                      >
                        Enroll
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="about-band about-band-tint"
          id="for-organizations"
          aria-labelledby="organizations-heading"
        >
          <div className="about-shell">
            <p className="about-eyebrow">FOR ORGANIZATIONS</p>
            <h2 className="about-section-title" id="organizations-heading">
              Professional training packages for CSOs, NGOs and teams
            </h2>
            <p className="section-subtitle">
              Delivered by people with real program experience, tailored to your
              team and your context.
            </p>

            <div className="training-grid">
              {trainingModes.map((mode) => (
                <article
                  className={`accent-card accent-card-${mode.accent}`}
                  key={mode.title}
                >
                  <h3>{mode.title}</h3>
                  <p>{mode.description}</p>
                </article>
              ))}
            </div>

            <div className="topic-list" aria-label="Training topics">
              {trainingTopics.map((topic) => (
                <span className="topic-tag" key={topic}>
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </>
  );
}
