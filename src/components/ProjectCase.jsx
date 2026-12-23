import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  ImageOff,
  X,
} from "lucide-react";

export default function ProjectCase({
  project,
  index,
  total,
  onClose,
  onPrev,
  onNext,
  prevTitle,
  nextTitle,
}) {
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);
  const [shot, setShot] = useState(0);
  const [imageError, setImageError] = useState({});

  const shots = useMemo(
    () =>
      project.gallery && project.gallery.length
        ? project.gallery
        : [{ src: project.cover, alt: project.title, caption: "" }],
    [project]
  );
  const activeShot = shots[shot] || shots[0];

  // Open as a native modal dialog, lock page scroll, restore focus on close.
  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.classList.add("is-locked");
    document.body.style.overflow = "hidden";
    if (dialog && !dialog.open) {
      dialog.showModal();
      // Land focus on the dialog body, not the Close button: if the case was
      // opened with Enter, the same keypress must not activate Close.
      dialog.querySelector(".case-shell")?.focus({ preventScroll: true });
    }
    return () => {
      if (dialog?.open) dialog.close();
      document.body.classList.remove("is-locked");
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Reset gallery when navigating between cases.
  useEffect(() => {
    setShot(0);
    setImageError({});
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project.slug]);

  // Preload gallery images once the case opens.
  useEffect(() => {
    shots.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  }, [shots]);

  const onTabKey = (event, current) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const dir = event.key === "ArrowRight" ? 1 : -1;
    const next = (current + dir + shots.length) % shots.length;
    setShot(next);
    const nextTab = dialogRef.current?.querySelector(`[data-shot-tab="${next}"]`);
    nextTab?.focus();
  };

  const failed = imageError[activeShot.src];
  const links = [];
  if (project.githubLink) {
    links.push({
      href: project.githubLink,
      label: "View on GitHub",
      icon: Github,
      external: true,
    });
  }
  if (project.liveLink) {
    links.push({
      href: project.liveLink,
      label: "Open live demo",
      icon: ExternalLink,
      external: true,
    });
  }

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog"
      aria-labelledby="case-title"
      onCancel={(event) => {
        // Escape is handled explicitly so the parent owns the open state; a
        // programmatic close during cleanup must never call onClose.
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="case-shell" tabIndex={-1}>
        <header className="case-top">
          <button type="button" className="case-close-text" onClick={onClose}>
            <X aria-hidden="true" /> <span>Close</span>
          </button>
          <span className="case-count" aria-live="polite">
            Case {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <div className="case-nav">
            <button
              type="button"
              className="case-icon-btn"
              onClick={onPrev}
              aria-label={`Previous project: ${prevTitle}`}
              title={`Previous — ${prevTitle}`}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className="case-icon-btn"
              onClick={onNext}
              aria-label={`Next project: ${nextTitle}`}
              title={`Next — ${nextTitle}`}
            >
              <ChevronRight aria-hidden="true" />
            </button>
            <button
              type="button"
              className="case-icon-btn case-x"
              onClick={onClose}
              aria-label="Close case study"
              title="Close (Esc)"
            >
              <X aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="case-scroll" ref={scrollRef}>
          <div className="case-grid">
            <div className="case-gallery">
              <figure className="case-stage">
                <div className="case-browser-bar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <em>{project.category}</em>
                </div>
                {failed ? (
                  <div className="case-img-fallback">
                    <ImageOff aria-hidden="true" />
                    <span>Screenshot unavailable</span>
                  </div>
                ) : (
                  <img
                    key={activeShot.src}
                    src={activeShot.src}
                    alt={activeShot.alt || project.title}
                    loading="eager"
                    decoding="async"
                    onError={() =>
                      setImageError((prev) => ({ ...prev, [activeShot.src]: true }))
                    }
                  />
                )}
              </figure>
              <p className="case-caption">{activeShot.caption}</p>

              {shots.length > 1 && (
                <div className="case-thumbs" role="tablist" aria-label="Project screenshots">
                  {shots.map((item, i) => (
                    <button
                      key={item.src + i}
                      type="button"
                      role="tab"
                      data-shot-tab={i}
                      aria-selected={i === shot}
                      aria-label={item.caption || `Screenshot ${i + 1}`}
                      tabIndex={i === shot ? 0 : -1}
                      className={`case-thumb ${i === shot ? "is-active" : ""}`}
                      onClick={() => setShot(i)}
                      onKeyDown={(event) => onTabKey(event, i)}
                    >
                      <img src={item.src} alt="" loading="lazy" decoding="async" />
                      <span>{String(i + 1).padStart(2, "0")}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="case-info">
              <p className="case-meta">
                <span className="case-cat">{project.category}</span>
                <span className="case-dot" aria-hidden="true" />
                <span>{project.year}</span>
              </p>
              <h2 className="case-title" id="case-title">
                {project.title}
              </h2>
              <p className="case-desc">{project.description}</p>

              {project.bullets?.length > 0 && (
                <ul className="case-points">
                  {project.bullets.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}

              <div className="case-tags" aria-label="Tech stack">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              {project.note && <p className="case-note">{project.note}</p>}
              {project.disclaimer && <p className="case-note">{project.disclaimer}</p>}

              <div className="case-links">
                {links.map((link) => {
                  const LinkIcon = link.icon;
                  return (
                    <a
                      key={link.href}
                      className={`btn ${link.label.startsWith("Open") ? "btn-lime" : "btn-ghost"}`}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer noopener" : undefined}
                    >
                      <LinkIcon aria-hidden="true" /> {link.label}
                    </a>
                  );
                })}
                {links.length === 0 && (
                  <span className="case-status">
                    {project.status}
                  </span>
                )}
              </div>
              {links.length > 0 && project.status && (
                <p className="case-status-line">{project.status}</p>
              )}
            </div>
          </div>

          <nav className="case-pager" aria-label="Browse projects">
            <button type="button" className="case-pager-btn is-prev" onClick={onPrev}>
              <span className="eyebrow">
                <ChevronLeft aria-hidden="true" /> Previous
              </span>
              <strong>{prevTitle}</strong>
            </button>
            <button type="button" className="case-pager-btn is-next" onClick={onNext}>
              <span className="eyebrow">
                Next <ChevronRight aria-hidden="true" />
              </span>
              <strong>{nextTitle}</strong>
            </button>
          </nav>
        </div>
      </div>
    </dialog>
  );
}
