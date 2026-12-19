import { Braces, Database, Layers3, Network, Sparkles, Wrench } from "lucide-react";
import Reveal from "../components/Reveal";

const groups = [
  { name: "Programming languages", icon: Braces, skills: ["Python", "Java", "C", "JavaScript"] },
  { name: "Frontend development", icon: Layers3, skills: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap"] },
  { name: "Backend development", icon: Network, skills: ["FastAPI", "Node.js", "Flask"] },
  { name: "AI & machine learning", icon: Sparkles, skills: ["OpenCV", "PyTorch", "Computer vision", "NLP", "Sentence Transformers"] },
  { name: "Databases", icon: Database, skills: ["MySQL", "MongoDB", "PostgreSQL", "SQLite"] },
  { name: "Tools & cloud", icon: Wrench, skills: ["Docker", "AWS", "Git", "GitHub"] },
];

export default function Skills() {
  return (
    <section className="section-block skills-section" id="Skills" aria-labelledby="skills-title">
      <div className="page-wrap">
        <div className="section-kicker"><span>03</span><span className="kicker-line" /><span>Tools I reach for</span></div>
        <div className="projects-intro skills-intro">
          <Reveal><p className="overline">A growing toolkit</p><h2 id="skills-title" className="section-title">Fluent in <em>the building blocks.</em></h2></Reveal>
          <Reveal delay={100}><p className="section-aside">A practical set of languages and tools I use across coursework, experiments, and the products I build.</p></Reveal>
        </div>
        <div className="skills-grid">
          {groups.map(({ name, icon: Icon, skills }, index) => (
            <Reveal as="article" className="skill-group" key={name} delay={index * 45}>
              <div className="skill-group-title"><Icon size={17} aria-hidden="true" /><h3>{name}</h3><span>0{index + 1}</span></div>
              <ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
