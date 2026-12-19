import { ArrowUpRight, Github } from "lucide-react";
import Reveal from "../components/Reveal";

const projects = [
  {
    number: "01", title: "Real-Time Multimodal AI Vision System",
    description: "A real-time vision system combining object detection, semantic segmentation, and multimodal analysis across live video streams.",
    tags: ["Python", "OpenCV", "PyTorch", "WebRTC", "FastAPI"], art: "vision", featured: true,
  },
  {
    number: "02", title: "Sahayak Kiosk & Admin",
    description: "A multilingual, AI-assisted banking kiosk and admin system with voice- and touch-based form filling, kiosk management, and analytics.",
    tags: ["React", "FastAPI", "Docker", "PostgreSQL", "AWS Bedrock"], art: "sahayak", featured: true,
    github: "https://github.com/Rithikzz/Sahayak-prototype",
  },
  {
    number: "03", title: "AI Contract Risk Analyzer",
    description: "An AI-powered contract analysis tool that flags risky clauses and delivers clause-level insights, summaries, and Q&A for legal review.",
    tags: ["FastAPI", "NLP", "Sentence Transformers", "SQLite", "Chart.js"], art: "contract",
    github: "https://github.com/Rithikzz/AI-Contract-Risk-Analyzer",
  },
  {
    number: "04", title: "AI Resume Builder",
    description: "An AI-powered resume builder for creating professional, ATS-friendly resumes, with content suggestions, templates, and a live preview.",
    tags: ["React", "AI", "Tailwind CSS"], art: "resume",
    github: "https://github.com/Rithikzz/Resume-Builder",
  },
  {
    number: "05", title: "AstroTrack",
    description: "A real-time astronomical object tracking system for celestial bodies, satellites, and space objects, with visualizations and orbital information.",
    tags: ["Python", "APIs", "Real-time Data"], art: "astro",
    github: "https://github.com/Rithikzz/AstroTrack",
  },
  {
    number: "06", title: "Crime Record Management",
    description: "A full-stack crime records platform for case tracking, evidence workflows, suspect profiles, and analytics with secure authentication.",
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "JWT"], art: "crime",
    github: "https://github.com/Rithikzz/crime",
  },
  {
    number: "07", title: "Worker Registry",
    description: "A role-based system for managing informal workers, employers, jobs, payments, disputes, and scheme enrollment.",
    tags: ["React", "Express", "MySQL", "JWT", "Tailwind CSS"], art: "registry",
    github: "https://github.com/Rithikzz/Registry",
  },
];

const artDetails = {
  vision: { label: "VISION / FIELD NOTES", mark: "CV", caption: "See the scene\nfrom every angle." },
  sahayak: { label: "SAHAYAK / SERVICE DESIGN", mark: "स", caption: "A clearer path\nto everyday banking." },
  contract: { label: "CONTRACT / REVIEW", mark: "§", caption: "Complex clauses.\nClearer signals." },
  resume: { label: "RESUME / BUILDER", mark: "CV", caption: "Make experience\neasier to tell." },
  astro: { label: "ASTROTRACK / ORBITAL", mark: "↗", caption: "A little closer\nto the moving sky." },
  crime: { label: "CASE / RECORDS", mark: "06", caption: "Case records,\nconnected clearly." },
  registry: { label: "WORK / REGISTRY", mark: "↔", caption: "People, work,\nand essential details." },
};

function ProjectArtwork({ project }) {
  const detail = artDetails[project.art];
  return (
    <div className={`project-artwork art-${project.art}`} aria-hidden="true">
      <div className="artwork-top"><span>{detail.label}</span><span>{project.number} / 07</span></div>
      <div className="artwork-center">
        <div className="artwork-mark">{detail.mark}</div>
        <p>{detail.caption}</p>
        <div className="artwork-orbit artwork-orbit-one" /><div className="artwork-orbit artwork-orbit-two" />
        <span className="artwork-cross artwork-cross-one" /><span className="artwork-cross artwork-cross-two" />
      </div>
      <div className="artwork-bottom"><span>SELECTED PROJECT</span><span>RITHIK S.</span></div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <Reveal as="article" className={`project-card ${project.featured ? "is-featured" : ""}`} delay={Math.min(index * 45, 180)}>
      <ProjectArtwork project={project} />
      <div className="project-content">
        <div className="project-heading-row"><span className="project-number">{project.number} / 07</span>{project.featured && <span className="project-featured-label">Selected work</span>}</div>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="tag-list" aria-label={`${project.title} technologies`}>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        {project.github && <a className="project-link" href={project.github} target="_blank" rel="noreferrer">View repository <Github size={15} aria-hidden="true" /><ArrowUpRight size={14} aria-hidden="true" /></a>}
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section className="section-block projects-section" id="Projects" aria-labelledby="projects-title">
      <div className="page-wrap">
        <div className="section-kicker"><span>02</span><span className="kicker-line" /><span>Work in progress & shipped ideas</span></div>
        <div className="projects-intro">
          <Reveal><p className="overline">Selected projects</p><h2 id="projects-title" className="section-title">Ideas made <em>tangible.</em></h2></Reveal>
          <Reveal delay={100}><p className="section-aside">A selection of software experiments and products across AI, full-stack development, computer vision, and connected systems.</p></Reveal>
        </div>
        <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} />)}</div>
      </div>
    </section>
  );
}
