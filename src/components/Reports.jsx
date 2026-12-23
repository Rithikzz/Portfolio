import { ArrowUpRight, FileText, Info } from "lucide-react";
import { publications, publicationsNote } from "../data/portfolio";

const pad = (n) => String(n).padStart(2, "0");

export default function Reports() {
  return (
    <section id="reports" className="reports-section" aria-labelledby="reports-title">
      <div className="wrap">
        <header className="reports-head" data-reveal>
          <div className="reports-heading">
            <span className="script">Research &amp; writing</span>
            <h2 className="display" id="reports-title">
              Reports<span className="dot">.</span>
            </h2>
          </div>
          <div className="reports-aside">
            <p className="reports-note">{publicationsNote}</p>
            <span className="reports-count">
              <i aria-hidden="true" /> {pad(publications.length)} documents · PDF
            </span>
          </div>
        </header>

        <ol className="reports-list">
          {publications.map((item, index) => (
            <li
              key={item.id}
              className="report-row"
              data-reveal
              style={{ "--reveal-delay": `${index * 70}ms` }}
            >
              <span className="report-index" aria-hidden="true">
                {pad(index + 1)}
              </span>

              <div className="report-main">
                <p className="report-meta">
                  <span className="report-year">{item.year}</span>
                  <span className="report-kind">{item.kind}</span>
                  <span className="report-field">{item.field}</span>
                </p>
                <h3 className="report-title">{item.title}</h3>
                <p className="report-subtitle">{item.subtitle}</p>
                <p className="report-desc">{item.description}</p>
                <div className="report-bottom">
                  <ul className="report-tags" aria-label="Topics">
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <span className="report-authors">By {item.authors}</span>
                </div>
              </div>

              <div className="report-action">
                <a
                  className="report-pdf"
                  href={item.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.pdfLabel}: ${item.title} (opens in a new tab)`}
                >
                  <span className="report-pdf-icon" aria-hidden="true">
                    <FileText />
                  </span>
                  <span className="report-pdf-text">
                    <strong>{item.pdfLabel}</strong>
                    <small>{item.status} · opens in new tab</small>
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
                {item.projectLink ? (
                  <a
                    className="report-alt-link"
                    href={item.projectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View related project
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>

        <p className="reports-foot" data-reveal>
          <Info aria-hidden="true" />
          PDF copies are hosted directly on this site. Reports are self-authored
          manuscripts and course evaluations — not peer-reviewed publications.
        </p>
      </div>
    </section>
  );
}
