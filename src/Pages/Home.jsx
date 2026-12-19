import { ArrowDownRight, ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import Reveal from "../components/Reveal";

const socials = [
  { label: "GitHub", href: "https://github.com/Rithikzz", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rithik-s-056804363", icon: Linkedin },
];

export default function Home() {
  return (
    <section className="hero-section" id="Home" aria-labelledby="hero-title">
      <div className="page-wrap hero-layout">
        <div className="hero-copy">
          <Reveal className="eyebrow"><span className="eyebrow-dot" /> AI & DATA SCIENCE <span className="eyebrow-divider">/</span> FULL-STACK DEVELOPER</Reveal>
          <Reveal as="h1" className="hero-title" delay={80} id="hero-title">
            Building software<br className="desktop-break" /> with <em>purpose</em> and<br className="desktop-break" /> a little intelligence<span className="title-period">.</span>
          </Reveal>
          <Reveal className="hero-intro" delay={150}>
            I’m Rithik, an AI & Data Science student and developer drawn to ideas that become useful software — from full-stack products to intelligent systems.
          </Reveal>

          <Reveal className="hero-actions" delay={220}>
            <a className="button button-primary" href="#Projects">Explore selected work <ArrowDownRight size={17} aria-hidden="true" /></a>
            <a className="button button-text" href="/Rithik-Resume.pdf" download="Rithik-S-Resume.pdf">Download résumé <ArrowUpRight size={16} aria-hidden="true" /></a>
          </Reveal>

          <Reveal className="hero-meta" delay={290}>
            <span className="location-line"><MapPin size={15} aria-hidden="true" /> Coimbatore, India</span>
            <span className="meta-separator" aria-hidden="true" />
            <div className="social-row" aria-label="Social profiles">
              {socials.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`Visit Rithik on ${label}`}>
                  {label}<Icon size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-portrait" delay={160}>
          <div className="portrait-frame">
            <div className="portrait-blue-field" aria-hidden="true" />
            <div className="portrait-index" aria-hidden="true"><span>PROFILE / 01</span><span>IN—26</span></div>
            <img src="/rithik%20one.png" alt="Rithik S, AI and Data Science student and developer" width="1200" height="1600" fetchPriority="high" />
            <div className="portrait-caption"><span>RITHIK S.</span><span>AI · SOFTWARE · SYSTEMS</span></div>
          </div>
          <span className="hero-side-note" aria-hidden="true">THOUGHTFUL BY DESIGN — BUILT TO BE USEFUL</span>
        </Reveal>
      </div>
      <div className="hero-bottomline page-wrap" aria-hidden="true"><span>Scroll to explore</span><span className="bottomline-rule" /><span>01 — 06</span></div>
    </section>
  );
}
