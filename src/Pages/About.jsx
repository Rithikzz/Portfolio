import { ArrowUpRight, BookOpen, Compass, Layers3 } from "lucide-react";
import Reveal from "../components/Reveal";

const focusAreas = ["Full-stack products", "Artificial intelligence", "Computer vision", "IoT & data" ];

export default function About() {
  return (
    <section className="section-block about-section" id="About" aria-labelledby="about-title">
      <div className="page-wrap">
        <div className="section-kicker"><span>01</span><span className="kicker-line" /><span>A little context</span></div>
        <div className="about-grid">
          <Reveal className="about-heading-wrap">
            <p className="overline">A student, always building</p>
            <h2 id="about-title" className="section-title">Curious about how things work. <em>Driven to make them useful.</em></h2>
          </Reveal>
          <Reveal className="about-copy" delay={100}>
            <p className="body-lead">I’m a third-year B.Tech student in Artificial Intelligence and Data Science at Karunya Institute of Technology and Sciences.</p>
            <p>My work moves between the web and intelligent systems. I enjoy taking an idea from a rough problem statement to a working interface, then figuring out how data, AI, or connected devices can make it more useful.</p>
            <p>Outside the code, I’m interested in the details that make software feel considered: clear flows, accessible interfaces, and tools that make sense to the people using them.</p>
            <a className="inline-link" href="#Experience">More about my path <ArrowUpRight size={15} aria-hidden="true" /></a>
          </Reveal>
        </div>

        <div className="about-lower-grid">
          <Reveal className="about-note" delay={80}>
            <div className="note-icon"><Compass size={18} aria-hidden="true" /></div>
            <div><p className="overline">What I’m drawn to</p><p className="note-copy">Practical ideas at the meeting point of software, intelligence, and the physical world.</p></div>
          </Reveal>
          <Reveal className="focus-panel" delay={140}>
            <div className="focus-panel-heading"><Layers3 size={16} aria-hidden="true" /><span>Areas of focus</span></div>
            <ul>{focusAreas.map((area, index) => <li key={area}><span>0{index + 1}</span>{area}</li>)}</ul>
          </Reveal>
          <Reveal className="education-panel" delay={200}>
            <div className="focus-panel-heading"><BookOpen size={16} aria-hidden="true" /><span>Currently learning</span></div>
            <p>Artificial Intelligence & Data Science</p>
            <small>Karunya Institute of Technology and Sciences · Coimbatore</small>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
