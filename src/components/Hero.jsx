import { Suspense, lazy, useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  Code2,
  Database,
  Download,
  Github,
  Globe,
  Instagram,
  Layers,
  Linkedin,
  MapPin,
  ScanLine,
  Terminal,
} from "lucide-react";
import { heroFloatingIcons, heroIdentities, profile, socials } from "../data/portfolio";
import { SIGNATURE_PATH, SIGNATURE_VIEWBOX } from "../data/signature";
import Magnetic from "./Magnetic";

const GlossyO = lazy(() => import("./GlossyO"));

const TOOL_ICONS = {
  code: Code2,
  terminal: Terminal,
  brain: BrainCircuit,
  scan: ScanLine,
  database: Database,
  layers: Layers,
  boxes: Boxes,
  globe: Globe,
};

const SOCIAL_ICONS = { github: Github, linkedin: Linkedin, instagram: Instagram };

function GlossyFallback() {
  return (
    <span className="glossy-o-fallback" aria-hidden="true">
      o
    </span>
  );
}

export default function Hero({ ready }) {
  const heroRef = useRef(null);
  const stageRef = useRef(null);

  // Subtle pointer parallax for the wordmark and floating tool layer.
  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return undefined;

    let frame = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const render = () => {
      frame = 0;
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      stage.style.setProperty("--mx", cx.toFixed(4));
      stage.style.setProperty("--my", cy.toFixed(4));
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        frame = window.requestAnimationFrame(render);
      }
    };

    const onMove = (event) => {
      if (event.pointerType === "touch") return;
      const rect = stage.getBoundingClientRect();
      tx = Math.max(-0.5, Math.min(0.5, (event.clientX - (rect.left + rect.width / 2)) / rect.width));
      ty = Math.max(-0.5, Math.min(0.5, (event.clientY - (rect.top + rect.height / 2)) / rect.height));
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="home" ref={heroRef} className={`hero ${ready ? "is-ready" : ""}`} aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-glow" />
        <svg className="hero-arcs" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <path
            className="hero-arc-1"
            d="M-80 640 C 210 430, 390 760, 650 640 S 1080 190, 1520 360"
          />
          <path
            className="hero-arc-2"
            d="M-120 300 C 260 520, 560 170, 900 300 S 1300 640, 1560 420"
          />
          <path
            className="hero-arc-3"
            d="M-40 780 C 300 640, 520 840, 860 730 S 1230 620, 1500 700"
          />
        </svg>
      </div>

      <div className="wrap hero-inner">
        <div className="hero-top">
          <div className="hero-hi">
            <span className="script">Hello!</span>
            <span>Rithik S · Portfolio</span>
          </div>
          <span className="hero-status">{profile.availability}</span>
        </div>

        <div className="hero-stage" ref={stageRef}>
          <div className="hero-tools" aria-hidden="true">
            {heroFloatingIcons.map((tool, index) => {
              const ToolIcon = TOOL_ICONS[tool.icon] || Code2;
              return (
                <div key={tool.label} className={`hero-tool ${index % 2 === 0 ? "is-lime" : ""}`}>
                  <span className="hero-tool-inner">
                    <ToolIcon />
                  </span>
                  <span className="hero-tool-label">{tool.label}</span>
                </div>
              );
            })}
          </div>

          <div className="hero-copy">
            <p className="hero-eyebrow">
              <span className="hero-eyebrow-name">{profile.name}</span>
              <span className="hero-eyebrow-dot" aria-hidden="true">·</span>
              <span className="hero-eyebrow-roles">{heroIdentities.join(" · ")}</span>
            </p>
            <h1 className="hero-word" aria-label="Portfolio">
              <span className="hero-letter" aria-hidden="true">
                P
              </span>
              <span className="hero-o-slot" aria-hidden="true">
                {ready ? (
                  <Suspense fallback={<GlossyFallback />}>
                    <GlossyO />
                  </Suspense>
                ) : (
                  <GlossyFallback />
                )}
              </span>
              <span className="hero-rest" aria-hidden="true">
                rtfolio
              </span>
            </h1>
            <div className="hero-sig" aria-hidden="true">
              <svg viewBox={SIGNATURE_VIEWBOX} role="presentation">
                <path d={SIGNATURE_PATH} />
              </svg>
            </div>
          </div>
        </div>

        <p className="hero-statement">
          <strong>{profile.statement.split(" through ")[0]} through</strong>{" "}
          {profile.statement.split(" through ")[1]}
        </p>

        <div className="hero-actions">
          <Magnetic strength={0.18}>
            <a className="btn btn-lime" href="#projects">
              View projects <ArrowUpRight aria-hidden="true" />
            </a>
          </Magnetic>
          <Magnetic strength={0.18}>
            <a className="btn btn-ghost" href={profile.resumeUrl} download={profile.resumeName}>
              Download CV <Download aria-hidden="true" />
            </a>
          </Magnetic>
        </div>

        <div className="hero-foot">
          <div className="hero-socials">
            {socials.map((social) => {
              const SocialIcon = SOCIAL_ICONS[social.icon];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.name}
                >
                  {SocialIcon ? <SocialIcon aria-hidden="true" /> : null}
                </a>
              );
            })}
          </div>
          <a className="hero-scroll" href="#projects">
            <ArrowDown aria-hidden="true" /> Scroll to explore
          </a>
          <span className="hero-loc">
            <MapPin aria-hidden="true" /> {profile.locationShort} · IST
          </span>
        </div>
      </div>
    </section>
  );
}
