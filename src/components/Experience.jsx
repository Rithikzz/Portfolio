import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { experience, profile } from "../data/portfolio";

const pad = (n) => String(n).padStart(2, "0");

export default function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="experience"
      className="experience-section"
      aria-labelledby="experience-title"
    >
      <div className="xp-sheet">
        <div className="wrap">
          <header className="xp-head" data-reveal>
            <div className="xp-heading">
              <span className="script xp-script">Where I&apos;ve worked</span>
              <h2 className="display xp-title" id="experience-title">
                Experience<span className="dot">.</span>
              </h2>
            </div>
            <p className="xp-lead">
              Community work, a full-stack internship and independent builds — with
              the details of what I actually shipped.
            </p>
          </header>

          <div className="xp-table" data-reveal>
            {experience.map((item, index) => {
              const isOpen = open === index;
              const triggerId = `xp-trigger-${index}`;
              const panelId = `xp-panel-${index}`;
              return (
                <article
                  key={`${item.role}-${item.org}`}
                  className={`xp-item ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    id={triggerId}
                    className="xp-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : index)}
                  >
                    <span className="xp-num">{pad(index + 1)}</span>
                    <span className="xp-period">{item.period}</span>
                    <span className="xp-main">
                      <strong>{item.role}</strong>
                      <span className="xp-org">{item.org}</span>
                      <em>{item.type}</em>
                    </span>
                    <span className="xp-toggle" aria-hidden="true">
                      {isOpen ? <Minus /> : <Plus />}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    className="xp-panel"
                    role="region"
                    aria-labelledby={triggerId}
                    inert={isOpen ? undefined : ""}
                  >
                    <div className="xp-panel-inner">
                      <div className="xp-panel-content">
                        <p className="xp-desc">{item.description}</p>
                        {item.points?.length > 0 ? (
                          <ul className="xp-points">
                            {item.points.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        ) : null}
                        {item.tags?.length > 0 ? (
                          <ul className="xp-tags" aria-label="Tools and technologies">
                            {item.tags.map((tag) => (
                              <li key={tag}>{tag}</li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="xp-foot" data-reveal>
            <span className="xp-foot-note">
              Roles, dates and details as listed on my resume and LinkedIn.
            </span>
            <a
              className="xp-more"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              View profile on LinkedIn <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
