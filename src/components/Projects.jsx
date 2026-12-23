import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "../data/portfolio";
import ProjectCase from "./ProjectCase";

const TOTAL = projects.length;

export default function Projects() {
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const viewportRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, dx: 0, moved: false, id: null });
  const rafRef = useRef(0);
  const pendingX = useRef(0);
  const releaseTimer = useRef(0);
  const triggerRef = useRef(null);

  const step = useCallback((dir) => {
    setActive((prev) => (prev + dir + TOTAL) % TOTAL);
  }, []);

  const openCase = useCallback((index) => {
    const focused = document.activeElement;
    triggerRef.current = focused instanceof HTMLElement ? focused : null;
    setOpenIndex(index);
  }, []);

  const closeCase = useCallback(() => {
    setOpenIndex(null);
    window.requestAnimationFrame(() => {
      const target = triggerRef.current;
      if (target && document.contains(target)) target.focus({ preventScroll: true });
    });
  }, []);

  const jump = useCallback(
    (index) => {
      if (index === active) {
        openCase(index);
        return;
      }
      setActive(index);
    },
    [active, openCase]
  );

  // Keep the horizontal gap responsive to the carousel width.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;
    const update = () => {
      const w = viewport.clientWidth;
      const gap = w < 640 ? Math.min(300, w * 0.76) : w < 1024 ? w * 0.3 : Math.min(410, w * 0.285);
      viewport.style.setProperty("--proj-gap", `${gap.toFixed(1)}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(viewport);
    return () => ro.disconnect();
  }, []);

  // Keyboard navigation when the carousel region has focus.
  const onKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(TOTAL - 1);
    } else if (event.key === "Enter" && event.target === event.currentTarget) {
      openCase(active);
    }
  };

  // Clicking the flanking cards (or the space beside the active card) steps
  // the deck. Some browsers do not hit-test rotated 3D siblings, so their
  // clicks land on the track; this keeps "Bring forward" working everywhere.
  const onDeckClick = (event) => {
    if (dragRef.current.moved) return;
    if (event.target instanceof Element && event.target.closest(".proj-card-btn")) return;
    const card = viewportRef.current?.querySelector(".proj-card.is-active");
    const rect = card?.getBoundingClientRect();
    if (!rect) return;
    if (event.clientX < rect.left) step(-1);
    else if (event.clientX > rect.right) step(1);
  };

  const onPointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragRef.current = {
      active: true,
      startX: event.clientX,
      dx: 0,
      moved: false,
      captured: false,
      id: event.pointerId,
    };
    window.clearTimeout(releaseTimer.current);
    setDragging(true);
    // Pointer capture is claimed only once the pointer actually drags (>6px),
    // so a plain click or tap on a card still reaches the card's button.
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const dx = event.clientX - drag.startX;
    drag.dx = dx;
    if (Math.abs(dx) > 6) {
      drag.moved = true;
      if (!drag.captured) {
        drag.captured = true;
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          /* ignore */
        }
      }
    }
    pendingX.current = dx;
    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        setDragX(pendingX.current);
      });
    }
  };

  const finishDrag = (event) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    drag.active = false;
    setDragging(false);
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    pendingX.current = 0;
    setDragX(0);
    const threshold = Math.min(72, Math.max(40, (viewportRef.current?.clientWidth || 600) * 0.08));
    if (Math.abs(drag.dx) > threshold) step(drag.dx < 0 ? 1 : -1);
    if (drag.captured) {
      try {
        event.currentTarget.releasePointerCapture?.(event.pointerId);
      } catch {
        /* ignore */
      }
    }
    drag.captured = false;
    releaseTimer.current = window.setTimeout(() => {
      dragRef.current.moved = false;
    }, 80);
  };

  const onCardClick = (index) => {
    if (dragRef.current.moved) return;
    jump(index);
  };

  useEffect(
    () => () => {
      window.cancelAnimationFrame(rafRef.current);
      window.clearTimeout(releaseTimer.current);
    },
    []
  );

  const cards = useMemo(
    () =>
      projects.map((project, index) => {
        let offset = index - active;
        if (offset > TOTAL / 2) offset -= TOTAL;
        if (offset < -TOTAL / 2) offset += TOTAL;
        return { project, index, offset, abs: Math.abs(offset) };
      }),
    [active]
  );

  const openProject = openIndex !== null ? projects[openIndex] : null;
  const prevIndex = openIndex !== null ? (openIndex - 1 + TOTAL) % TOTAL : 0;
  const nextIndex = openIndex !== null ? (openIndex + 1) % TOTAL : 0;

  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-title">
      <div className="wrap projects-head" data-reveal>
        <div className="projects-title-wrap">
          <span className="script">Selected</span>
          <h2 className="display" id="projects-title">
            Projects<span className="dot">.</span>
          </h2>
        </div>
        <p className="projects-note">
          Eight builds across AI, data and full-stack —{" "}
          <span>drag the deck, use the arrows, or open a case to look closer.</span>
        </p>
      </div>

      <div className="proj-deck">
        <div
          ref={viewportRef}
          className={`proj-viewport ${dragging ? "is-dragging" : ""}`}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected projects"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onClick={onDeckClick}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          <div className="proj-track" style={{ "--drag": `${dragX}px` }}>
            {cards.map(({ project, index, offset, abs }) => {
              const isActive = offset === 0;
              const isFar = abs > 2;
              return (
                <article
                  key={project.slug}
                  className={`proj-card ${isActive ? "is-active" : ""} ${isFar ? "is-far" : ""}`}
                  style={{ "--o": offset, "--abs": abs }}
                  data-abs={abs}
                  aria-hidden={abs > 2 ? "true" : undefined}
                >
                  <button
                    type="button"
                    className="proj-card-btn"
                    tabIndex={isActive ? 0 : -1}
                    aria-label={
                      isActive
                        ? `Open case study: ${project.title}`
                        : `Bring ${project.title} to the front`
                    }
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => onCardClick(index)}
                  >
                    <div className="proj-card-media">
                      <img
                        src={project.cover}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        draggable="false"
                      />
                      <span className="proj-card-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="proj-card-cat">{project.category}</span>
                    </div>
                    <div className="proj-card-body">
                      <div className="proj-card-title-row">
                        <h3>{project.shortTitle}</h3>
                        <span className="proj-card-year">{project.year}</span>
                      </div>
                      <div className="proj-card-tags" aria-hidden="true">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <span className="proj-card-cta">
                        {isActive ? "Open case study" : "Bring forward"}
                        <ArrowUpRight aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <div className="wrap proj-controls">
        <button
          type="button"
          className="proj-arrow"
          onClick={() => step(-1)}
          aria-label="Previous project"
        >
          <ChevronLeft aria-hidden="true" />
        </button>

        <div className="proj-status">
          <span className="proj-count" aria-live="polite">
            <strong key={active}>{String(active + 1).padStart(2, "0")}</strong>
            <span>/ {String(TOTAL).padStart(2, "0")}</span>
          </span>
          <div className="proj-ticks" role="tablist" aria-label="Choose project">
            {projects.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`${String(index + 1).padStart(2, "0")}: ${project.shortTitle}`}
                className={`proj-tick ${index === active ? "is-active" : ""}`}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          className="proj-arrow"
          onClick={() => step(1)}
          aria-label="Next project"
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>

      {openProject && (
        <ProjectCase
          project={openProject}
          index={openIndex}
          total={TOTAL}
          onClose={closeCase}
          onPrev={() => setOpenIndex(prevIndex)}
          onNext={() => setOpenIndex(nextIndex)}
          prevTitle={projects[prevIndex].shortTitle}
          nextTitle={projects[nextIndex].shortTitle}
        />
      )}
    </section>
  );
}
