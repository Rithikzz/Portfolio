import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  Award,
  BookOpen,
  GraduationCap,
  MapPin,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  aboutFacts,
  certifications,
  education,
  events,
  skillCategories,
  storyChapters,
  totalSkillCount,
} from "../data/portfolio";
import useReducedMotion from "../hooks/useReducedMotion";
import { scrollToElement, scrollToY } from "../lib/scroll";
import ParticlePortrait from "./ParticlePortrait";

gsap.registerPlugin(ScrollTrigger);

const TOTAL = storyChapters.length;
const PIN_QUERY = "(min-width: 960px) and (prefers-reduced-motion: no-preference)";
const FLOW_PATH =
  "M-80 820 C 190 700, 400 845, 690 790 S 1100 660, 1520 750";

const pad = (n) => String(n).padStart(2, "0");

function PanelHead({ script, title, children, className = "" }) {
  const label = title.endsWith(".") ? title.slice(0, -1) : title;
  return (
    <header className={`story-panel-head ${className}`}>
      <span className="script story-script">{script}</span>
      <h2 className="display story-title">
        {label}
        <span className="dot">.</span>
      </h2>
      {children}
    </header>
  );
}

function AboutPanel() {
  return (
    <div className="story-panel-grid about-grid">
      <div className="about-copy">
        <PanelHead script="Hello!" title="About me.">
          <p className="story-lead">
            I&apos;m <strong>Rithik S</strong> — an AI &amp; Data Science student and
            full-stack developer based in{" "}
            <strong className="lime-text">Ooty, Tamil Nadu, India.</strong>
          </p>
        </PanelHead>
        <div className="about-body">
          <p>
            I&apos;m pursuing a B.Tech in Artificial Intelligence &amp; Data Science at
            Karunya Institute of Technology and Sciences, Coimbatore. I like working
            across the whole stack — computer-vision models and NLP pipelines on one
            side, React interfaces and FastAPI or Node backends on the other.
          </p>
          <p>
            Outside coursework I build end-to-end products: real-time vision systems,
            contract-analysis tools, dashboards and CRMs. Right now I&apos;m open to
            internships and freelance work.
          </p>
        </div>
        <dl className="about-facts">
          {aboutFacts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.value}</dt>
              <dd>{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="about-portrait">
        <ParticlePortrait />
      </div>
    </div>
  );
}

function SkillsPanel() {
  return (
    <div className="story-panel-inner skills-layout">
      <div className="skills-intro">
        <PanelHead script="My Toolkit" title="Skills.">
          <p className="story-copy">
            {totalSkillCount} tools across {skillCategories.length} areas — languages,
            frontend, backend, AI and the cloud / IoT layer around them. Move the
            pointer into each card to bring the list forward.
          </p>
        </PanelHead>
        <div className="skills-total">
          <strong>{pad(totalSkillCount)}</strong>
          <span>
            tools &amp; technologies
            <br />
            in daily rotation
          </span>
        </div>
      </div>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <article key={category.id} className="skill-card" tabIndex={0}>
            <div className="skill-card-top">
              <span className="skill-index">{pad(index + 1)}</span>
              <h3>{category.label}</h3>
            </div>
            <p className="skill-blurb">{category.blurb}</p>
            <ul className="skill-tools" aria-label={`${category.label} tools`}>
              {category.tools.map((tool) => (
                <li key={tool.name} title={tool.note ? `${tool.name} — ${tool.note}` : tool.name}>
                  <span aria-hidden="true">{tool.abbr}</span>
                  {tool.name}
                  {tool.note ? <em>· {tool.note}</em> : null}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

function EducationPanel() {
  return (
    <div className="story-panel-inner education-layout">
      <PanelHead script="Academics" title="Education." className="education-head">
        <p className="story-copy">
          Formal grounding in artificial intelligence, machine learning, data science
          and software engineering — applied through hands-on builds.
        </p>
      </PanelHead>
      <div className="edu-list">
        {education.map((item, index) => (
          <article key={item.title} className="edu-card">
            <div className="edu-rail">
              <span className="edu-num">{pad(index + 1)}</span>
              <span className="edu-line" aria-hidden="true" />
              <GraduationCap aria-hidden="true" />
            </div>
            <div className="edu-main">
              <div className="edu-top">
                <span className="edu-period">{item.period}</span>
                <span className="edu-detail">{item.detail}</span>
              </div>
              <h3>{item.title}</h3>
              <p className="edu-org">{item.org}</p>
              <p className="edu-loc">
                <MapPin aria-hidden="true" /> {item.location}
              </p>
              {item.note ? <p className="edu-note">{item.note}</p> : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function CertificatesPanel() {
  return (
    <div className="story-panel-inner certs-layout">
      <PanelHead script="Credentials" title="Certificates." className="certs-head">
        <p className="story-copy">
          Nine certifications and course completions across Linux, full-stack
          development, databases, cloud, generative AI and data analysis.
        </p>
      </PanelHead>
      <ol className="certs-grid">
        {certifications.map((cert, index) => (
          <li key={cert.name} className="cert-card" tabIndex={0}>
            <div className="cert-card-top">
              <span className="cert-num">{pad(index + 1)}</span>
              <Award aria-hidden="true" />
            </div>
            <h3>{cert.name}</h3>
            <div className="cert-meta">
              <span>{cert.issuer}</span>
              {cert.date ? <em>{cert.date}</em> : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function AchievementsPanel() {
  return (
    <div className="story-panel-grid achievements-grid">
      <div className="achievements-copy">
        <PanelHead script="Beyond the classroom" title="Achievements.">
          <p className="story-lead">
            Hackathons, community work and independent builds — where the coursework
            turns into things people can use.
          </p>
        </PanelHead>
        <ul className="achievement-points">
          <li>
            <Trophy aria-hidden="true" />
            <span>
              <strong>HackWithAMYPO 2026</strong> — led Stage 1 of Team LNX&apos;s
              resource-aware AI request router.
            </span>
          </li>
          <li>
            <BookOpen aria-hidden="true" />
            <span>
              <strong>Three research &amp; evaluation reports</strong> written across
              medical imaging, NLP and big-data analysis.
            </span>
          </li>
          <li>
            <Sparkles aria-hidden="true" />
            <span>
              <strong>Frontend Developer</strong> at dot.dev Club, Karunya University —
              building for the campus developer community.
            </span>
          </li>
        </ul>
      </div>
      <div className="event-stack">
        {events.map((event) => (
          <article key={event.title} className="event-card">
            <div className="event-card-top">
              <span className="event-date">{event.date}</span>
              <span className="event-badge">Hackathon</span>
            </div>
            <h3>{event.title}</h3>
            <p className="event-role">{event.role}</p>
            <p className="event-detail">{event.detail}</p>
            <div className="event-tags">
              {event.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
        <p className="event-footnote">
          <Sparkles aria-hidden="true" /> Team LNX · Stage 1 technical documentation
          &amp; architecture
        </p>
      </div>
    </div>
  );
}

const PANELS = [AboutPanel, SkillsPanel, EducationPanel, CertificatesPanel, AchievementsPanel];

export default function AboutStory() {
  const reduced = useReducedMotion();
  const [pinned, setPinned] = useState(
    () => typeof window !== "undefined" && window.matchMedia(PIN_QUERY).matches
  );
  const [active, setActive] = useState(0);

  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const flowRef = useRef(null);
  const cometRef = useRef(null);
  const panelRefs = useRef([]);
  const chaptersRef = useRef(null);
  const chapterRefs = useRef([]);
  const scrollTriggerRef = useRef(null);
  const pinnedRef = useRef(pinned);
  pinnedRef.current = pinned;

  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const onChange = () => setPinned(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const applyProgress = useCallback((progress) => {
    const p = Math.min(1, Math.max(0, progress));
    const section = sectionRef.current;
    if (section) section.style.setProperty("--story-progress", p.toFixed(4));
    if (flowRef.current) flowRef.current.style.strokeDashoffset = (1 - p).toFixed(4);
    if (cometRef.current && flowRef.current) {
      const length = flowRef.current.getTotalLength();
      const point = flowRef.current.getPointAtLength(length * p);
      cometRef.current.setAttribute("cx", point.x.toFixed(1));
      cometRef.current.setAttribute("cy", point.y.toFixed(1));
    }
  }, []);

  // Desktop: pin the stage and scrub the track horizontally.
  useEffect(() => {
    if (!pinned) return undefined;
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track) return undefined;

    const ctx = gsap.context(() => {
      const distance = () => Math.max(1, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            applyProgress(self.progress);
            const idx = Math.min(TOTAL - 1, Math.round(self.progress * (TOTAL - 1)));
            setActive((prev) => (prev === idx ? prev : idx));
          },
          onRefresh: (self) => applyProgress(self.progress),
        },
      });
      scrollTriggerRef.current = tween.scrollTrigger;
      applyProgress(0);
    }, section);

    const refresh = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      window.cancelAnimationFrame(refresh);
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [pinned, applyProgress]);

  // Mobile / reduced motion: vertical story. Track reading progress + active panel.
  useEffect(() => {
    if (pinned) return undefined;
    const section = sectionRef.current;
    if (!section) return undefined;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight;
      const denom = Math.max(1, rect.height - viewport * 0.55);
      const progress = Math.min(1, Math.max(0, (viewport * 0.35 - rect.top) / denom));
      applyProgress(progress);

      const marker = viewport * 0.42;
      let next = 0;
      panelRefs.current.forEach((panel, index) => {
        if (panel && panel.getBoundingClientRect().top <= marker) next = index;
      });
      setActive((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned, applyProgress]);

  // Stacked layout: keep the active chapter visible in the scrollable strip.
  useEffect(() => {
    if (pinned) return;
    const nav = chaptersRef.current;
    const button = chapterRefs.current[active];
    if (!nav || !button) return;
    const max = nav.scrollWidth - nav.clientWidth;
    if (max <= 2) return;
    const target = button.offsetLeft - (nav.clientWidth - button.offsetWidth) / 2;
    nav.scrollTo({
      left: Math.max(0, Math.min(max, target)),
      behavior: reduced ? "auto" : "smooth",
    });
  }, [active, pinned, reduced]);

  const goToChapter = (index) => {
    const opts = { immediate: reduced, duration: 1.1, force: true, lock: true };
    if (pinnedRef.current && scrollTriggerRef.current) {
      const st = scrollTriggerRef.current;
      const top = st.start + (st.end - st.start) * (index / (TOTAL - 1));
      scrollToY(top, opts);
      return;
    }
    scrollToElement(panelRefs.current[index], opts);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`story ${pinned ? "is-pinned" : "is-stacked"}`}
      aria-labelledby="story-title"
      style={{ "--story-progress": 0 }}
    >
      <div ref={pinRef} className="story-pin">
        <div className="story-backdrop" aria-hidden="true">
          <span className="story-orb story-orb-1" />
          <span className="story-orb story-orb-2" />
          <svg className="story-flow" viewBox="0 0 1440 900" preserveAspectRatio="none">
            <path className="story-flow-base" d={FLOW_PATH} pathLength="1" />
            <path ref={flowRef} className="story-flow-live" d={FLOW_PATH} pathLength="1" />
            <circle ref={cometRef} className="story-comet" r="6" cx="0" cy="650" />
          </svg>
          <span className="story-grid" />
        </div>

        <div className="story-hud">
          <div className="wrap story-hud-inner">
            <div className="story-bar" aria-hidden="true">
              <span className="story-bar-fill" />
            </div>
            <div className="story-hud-row">
              <span className="story-count" aria-hidden="true">
                <strong>{pad(active + 1)}</strong>
                <span>/ {pad(TOTAL)}</span>
              </span>
              <nav
                ref={chaptersRef}
                className="story-chapters"
                aria-label="Chapters in this story"
              >
                {storyChapters.map((chapter, index) => (
                  <button
                    key={chapter.id}
                    ref={(node) => {
                      chapterRefs.current[index] = node;
                    }}
                    type="button"
                    aria-current={active === index ? "true" : undefined}
                    className={`story-chapter ${active === index ? "is-active" : ""}`}
                    onClick={() => goToChapter(index)}
                  >
                    <i aria-hidden="true" />
                    {chapter.label}
                  </button>
                ))}
              </nav>
              <span className="story-hint" aria-hidden="true">
                {pinned ? (
                  <>
                    Scroll to travel <ArrowDown />
                  </>
                ) : (
                  "Rithik S · Story"
                )}
              </span>
            </div>
          </div>
        </div>

        <div className="story-stage">
          <div ref={trackRef} className="story-track">
            {PANELS.map((Panel, index) => (
              <article
                key={storyChapters[index].id}
                ref={(node) => {
                  panelRefs.current[index] = node;
                }}
                className={`story-panel story-panel-${storyChapters[index].id} ${
                  active === index ? "is-current" : ""
                }`}
                data-chapter={storyChapters[index].id}
                aria-hidden={pinned && active !== index ? "true" : undefined}
                inert={pinned && active !== index ? "" : undefined}
              >
                <div className="wrap story-panel-inner">
                  <Panel />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <h2 id="story-title" className="sr-only">
        About Rithik S — skills, education, certificates and achievements
      </h2>
    </section>
  );
}
