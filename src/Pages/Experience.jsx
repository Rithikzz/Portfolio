import { ArrowUpRight, GraduationCap } from "lucide-react";
import Reveal from "../components/Reveal";

const entries = [
  {
    period: "Current",
    kind: "Student community",
    title: "Frontend Developer",
    place: "dot.dev Club · Karunya University",
    detail: "Frontend development work as part of the developer community at Karunya University.",
  },
  {
    period: "2024 — Present",
    kind: "Education",
    title: "B.Tech, Artificial Intelligence & Data Science",
    place: "Karunya Institute of Technology and Sciences · Coimbatore, India",
    detail: "Undergraduate study alongside hands-on work in full-stack development, machine learning, computer vision, and IoT.",
  },
];

export default function Experience() {
  return (
    <section className="section-block experience-section" id="Experience" aria-labelledby="experience-title">
      <div className="page-wrap">
        <div className="section-kicker"><span>04</span><span className="kicker-line" /><span>Learning by doing</span></div>
        <div className="experience-layout">
          <Reveal className="experience-heading"><p className="overline">Education & experience</p><h2 id="experience-title" className="section-title">A path still <em>unfolding.</em></h2><p className="section-aside">Building a foundation in intelligent systems, one project and one semester at a time.</p><a href="/Rithik-Resume.pdf" download="Rithik-S-Resume.pdf" className="inline-link">Full details in my résumé <ArrowUpRight size={15} aria-hidden="true" /></a></Reveal>
          <div className="timeline">
            {entries.map((entry, index) => (
              <Reveal as="article" className="timeline-entry" key={entry.title} delay={index * 100}>
                <div className="timeline-marker" aria-hidden="true"><GraduationCap size={16} /></div>
                <div className="timeline-copy"><div className="timeline-meta"><span>{entry.kind}</span><span>{entry.period}</span></div><h3>{entry.title}</h3><p className="timeline-place">{entry.place}</p><p className="timeline-detail">{entry.detail}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
