/**
 * Single source of truth for the portfolio.
 *
 * Everything here is grounded in Rithik's own resumes, certificates, reports,
 * GitHub repositories and previously shipped portfolio pages. Do not add
 * unverified claims, clients, metrics or publications here.
 */

export const profile = {
  name: "Rithik S",
  firstName: "Rithik",
  roles: [
    "AI & Data Science Student",
    "Full Stack Developer",
    "Creative Technologist",
  ],
  roleLine: "AI & Data Science Student · Full Stack Developer",
  statement:
    "Building intelligent digital experiences through technology and creativity.",
  email: "sankarrithik5@gmail.com",
  phone: "+91 63836 16410",
  phoneHref: "+916383616410",
  location: "Ooty, Tamil Nadu, India",
  locationShort: "Ooty, India",
  timezone: "IST · UTC+5:30",
  availability: "Open to Internships & Freelance",
  education: "B.Tech Artificial Intelligence & Data Science",
  institution: "Karunya Institute of Technology and Sciences",
  resumeUrl: "/Rithik_Resume.pdf",
  resumeName: "Rithik_Resume.pdf",
  github: "https://github.com/Rithikzz",
  linkedin: "https://www.linkedin.com/in/rithik-s-056804363/",
  instagram: "https://www.instagram.com/_rithik_.s/",
  website: "https://rithiks.tech",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "reports", label: "Reports" },
  { id: "contact", label: "Contact" },
];

export const sectionIds = [
  "home",
  "projects",
  "about",
  "services",
  "experience",
  "reports",
  "contact",
];

export const storyChapters = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "certificates", label: "Certificates" },
  { id: "achievements", label: "Achievements" },
];

export const socials = [
  { name: "GitHub", url: profile.github, handle: "@Rithikzz", icon: "github" },
  {
    name: "LinkedIn",
    url: profile.linkedin,
    handle: "rithik-s",
    icon: "linkedin",
  },
  {
    name: "Instagram",
    url: profile.instagram,
    handle: "@_rithik_.s",
    icon: "instagram",
  },
];

export const heroIdentities = [
  "AI & Data Science Student",
  "Full Stack Developer",
  "Creative Technologist",
];

export const heroFloatingIcons = [
  { icon: "code", label: "React" },
  { icon: "terminal", label: "Python" },
  { icon: "brain", label: "PyTorch" },
  { icon: "scan", label: "OpenCV" },
  { icon: "database", label: "MongoDB" },
  { icon: "layers", label: "Next.js" },
  { icon: "boxes", label: "Docker" },
  { icon: "globe", label: "AWS" },
];

export const aboutFacts = [
  { value: "7.5", label: "CGPA · B.Tech AI & DS" },
  { value: "08", label: "Selected projects" },
  { value: "09", label: "Certifications" },
  { value: "03", label: "Research reports" },
];

/* ------------------------------------------------------------------ */
/*  Skills — grouped as an index, never as proficiency percentages     */
/* ------------------------------------------------------------------ */

export const skillCategories = [
  {
    id: "languages",
    label: "Languages",
    short: "Languages",
    blurb:
      "The languages I think in — from Python and JavaScript to C, Java, and Rust, which I'm exploring.",
    tools: [
      { abbr: "PY", name: "Python" },
      { abbr: "JS", name: "JavaScript" },
      { abbr: "TS", name: "TypeScript" },
      { abbr: "JV", name: "Java" },
      { abbr: "C", name: "C" },
      { abbr: "RS", name: "Rust", note: "exploring" },
      { abbr: "SQL", name: "SQL" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend Engineering",
    short: "Frontend",
    blurb:
      "Interfaces that stay fast and legible — component systems, layout, and the details in between.",
    tools: [
      { abbr: "RE", name: "React" },
      { abbr: "NX", name: "Next.js" },
      { abbr: "TW", name: "Tailwind CSS" },
      { abbr: "BS", name: "Bootstrap" },
      { abbr: "VT", name: "Vite" },
      { abbr: "HT", name: "HTML" },
      { abbr: "CS", name: "CSS" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Databases",
    short: "Backend & Data",
    blurb:
      "APIs and persistence layers that carry an idea from prototype to something people can use.",
    tools: [
      { abbr: "ND", name: "Node.js" },
      { abbr: "EX", name: "Express" },
      { abbr: "FA", name: "FastAPI" },
      { abbr: "FL", name: "Flask" },
      { abbr: "MG", name: "MongoDB" },
      { abbr: "MY", name: "MySQL" },
      { abbr: "PG", name: "PostgreSQL" },
      { abbr: "SQ", name: "SQLite" },
    ],
  },
  {
    id: "ai",
    label: "AI / ML & Data Science",
    short: "AI & Data Science",
    blurb:
      "From classical machine learning to computer vision and NLP — the libraries I reach for to make software perceive and reason.",
    tools: [
      { abbr: "PT", name: "PyTorch" },
      { abbr: "CV", name: "OpenCV" },
      { abbr: "SK", name: "Scikit-learn" },
      { abbr: "NP", name: "NumPy" },
      { abbr: "PD", name: "Pandas" },
      { abbr: "MP", name: "Matplotlib" },
      { abbr: "SB", name: "Seaborn" },
      { abbr: "ST", name: "Sentence Transformers" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud, IoT & Tools",
    short: "Cloud & Tools",
    blurb:
      "Where software meets the real world: shipping, versioning, hardware, and telling the story with data.",
    tools: [
      { abbr: "AW", name: "AWS" },
      { abbr: "DK", name: "Docker" },
      { abbr: "GT", name: "Git" },
      { abbr: "GH", name: "GitHub" },
      { abbr: "WR", name: "WebRTC" },
      { abbr: "AR", name: "Arduino" },
      { abbr: "TB", name: "Tableau" },
      { abbr: "TK", name: "Tinkercad" },
    ],
  },
];

export const totalSkillCount = skillCategories.reduce(
  (sum, category) => sum + category.tools.length,
  0
);

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */

export const projects = [
  {
    slug: "multimodal-vision",
    title: "Real-Time Multimodal AI Vision System",
    shortTitle: "Multimodal AI Vision",
    category: "AI / Computer Vision",
    year: "Ongoing",
    cover: "/projects/multimodal-objects.webp",
    description:
      "A high-performance real-time AI vision system that combines object detection, semantic segmentation, and multimodal analysis.",
    bullets: [
      "Engineered a live video processing pipeline achieving 30 FPS with GPU acceleration, combining object detection, segmentation, and scene understanding in a unified multimodal system.",
      "Exposed inference results via a FastAPI backend with WebRTC for real-time streaming to browser-based clients with minimal latency.",
    ],
    tags: ["Python", "OpenCV", "PyTorch", "FastAPI", "WebRTC"],
    githubLink: "https://github.com/Rithikzz/multimodal-vision-system",
    liveLink: "",
    status: "Public repository · in progress",
    disclaimer:
      "The frame shown here is generated by running the object-detection module from the repository on a sample image. The broader real-time pipeline is still in progress.",
    gallery: [
      {
        src: "/projects/multimodal-objects.webp",
        alt: "Object detection output frame from the Multimodal Vision system with bounding boxes around laptops, a cup, a book and a chair",
        caption:
          "Object-detection sample frame produced by the repository's YOLO pipeline.",
      },
    ],
  },
  {
    slug: "contract-risk-analyzer",
    title: "AI Contract Risk Analyzer",
    shortTitle: "Contract Risk Analyzer",
    category: "AI / NLP",
    year: "LegalMind AI",
    cover: "/projects/contract-dashboard.webp",
    description:
      "AI-powered contract analysis that flags risky clauses and delivers clause-level insights, summaries, and Q&A for legal review.",
    bullets: [
      "Built an end-to-end AI web app that parses legal contracts (PDF/DOCX/TXT), segments clauses, and detects risks across liability, indemnity, termination, confidentiality, and IP categories.",
      "Implemented hybrid legal intelligence — rule-based detection with Sentence Transformers semantic retrieval — powering an interactive AI Q&A assistant over contract content.",
      "Developed a clause comparison view (original vs. rewritten) with risk heatmap visualization and async processing for large documents.",
    ],
    tags: [
      "FastAPI",
      "Python",
      "Sentence Transformers",
      "SQLite",
      "Chart.js",
      "NLP",
    ],
    githubLink: "https://github.com/Rithikzz/AI-Contract-Risk-Analyzer",
    liveLink: "",
    status: "Public repository",
    gallery: [
      {
        src: "/projects/contract-dashboard.webp",
        alt: "LegalMind AI analysis dashboard showing a risk score of 93, two high, two medium and two low risk issues",
        caption:
          "Risk assessment dashboard after analysing the repository's demo contract.",
      },
      {
        src: "/projects/contract-clauses.webp",
        alt: "Risky clauses view with highlighted contract text and severity filters",
        caption:
          "Clause-level risk highlighting with severity filters and recommended rewrites.",
      },
      {
        src: "/projects/contract-assistant.webp",
        alt: "AI assistant view inside the contract risk analyzer",
        caption: "AI assistant view for clause-level Q&A.",
      },
      {
        src: "/projects/contract-upload.webp",
        alt: "Contract upload screen supporting PDF, DOCX and TXT files",
        caption: "Upload screen — PDF, DOCX and TXT contracts.",
      },
    ],
  },
  {
    slug: "sahayak",
    title: "Sahayak Kiosk & Admin",
    shortTitle: "Sahayak Kiosk",
    category: "Full Stack / AI",
    year: "Hackathon build",
    cover: "/projects/sahayak-kiosk.webp",
    description:
      "Multilingual AI-assisted banking kiosk and admin system with voice and touch form filling, kiosk management, and analytics.",
    bullets: [
      "Designed and built a full-stack AI assistance platform comprising a kiosk interface, admin dashboard, and backend service layer for real-world deployment.",
      "Integrated AI pipelines to deliver contextual, intelligent assistance to end users through a unified multi-component interface.",
    ],
    tags: ["React", "FastAPI", "Node.js", "MongoDB", "Docker", "AWS Bedrock"],
    githubLink: "https://github.com/Rithikzz/Sahayak-prototype",
    liveLink: "",
    status: "Public repository",
    gallery: [
      {
        src: "/projects/sahayak-kiosk.webp",
        alt: "Sahayak kiosk interface showing step 1 of 8 of the guided transaction form",
        caption:
          "Kiosk walkthrough — Field 1 of 8 in the guided form (captured by the repo's Playwright E2E test).",
      },
      {
        src: "/projects/sahayak-admin.webp",
        alt: "Sahayak language selection screen offering English, Hindi and Tamil",
        caption:
          "Multilingual entry point — English, हिंदी and தமிழ் (Playwright walkthrough capture).",
      },
    ],
  },
  {
    slug: "gigflow",
    title: "GigFlow — Smart CRM Dashboard",
    shortTitle: "GigFlow CRM",
    category: "Full Stack / CRM",
    year: "Live project",
    cover: "/projects/gigflow-register.webp",
    description:
      "A CRM dashboard for freelancers and agencies — lead pipeline management with JWT authentication, role-based access, debounced search, multi-condition filters and one-click CSV export.",
    bullets: [
      "Built a TypeScript React client and Express/MongoDB API with JWT authentication and role-based authorization for sales and admin users.",
      "Added a reusable toolbar with debounced search, status and source filters, sorting, pagination and CSV export of the filtered records.",
      "Kept filter state deep-linkable through URL search params, with shimmer skeleton loading and Docker-based containerisation.",
    ],
    tags: ["React", "TypeScript", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    githubLink: "https://github.com/Rithikzz/GigFlow",
    liveLink: "https://gig-flow-kappa-green.vercel.app",
    status: "Live · public repository",
    note: "The API is hosted on a free tier, so the first request after a quiet period can take a moment to wake up.",
    gallery: [
      {
        src: "/projects/gigflow-register.webp",
        alt: "GigFlow create account screen with name, work email, password and role fields",
        caption: "Create-account screen from the live deployment.",
      },
      {
        src: "/projects/gigflow-login.webp",
        alt: "GigFlow sign in screen with corporate email and password fields",
        caption: "Sign-in screen for the GigFlow CRM.",
      },
    ],
  },
  {
    slug: "ai-resume-builder",
    title: "AI Resume Builder",
    shortTitle: "AI Resume Builder",
    category: "AI / Web App",
    year: "Web app",
    cover: "/projects/resume-home.webp",
    description:
      "An intelligent resume builder powered by AI that helps users create professional, ATS-friendly resumes.",
    bullets: [],
    tags: ["React", "AI", "Tailwind CSS"],
    githubLink: "https://github.com/Rithikzz/Resume-Builder",
    liveLink: "",
    status: "Public repository",
    gallery: [
      {
        src: "/projects/resume-home.webp",
        alt: "AI Resume Builder landing page with the headline Create your professional resume with AI-Powered assistance",
        caption: "Landing page of the AI Resume Builder web app.",
      },
      {
        src: "/projects/resume-login.webp",
        alt: "Login screen of the AI Resume Builder",
        caption: "Account login screen.",
      },
    ],
  },
  {
    slug: "astrotrack",
    title: "AstroTrack — NASA NEO Dashboard",
    shortTitle: "AstroTrack",
    category: "Data / Python",
    year: "Data dashboard",
    cover: "/projects/astrotrack-dashboard.webp",
    description:
      "A real-time NASA Near-Earth Object dashboard that fetches asteroid close-approach data, stores it in SQLite and lets you filter, search and inspect NEOs.",
    bullets: [
      "Fetches Near-Earth Object data from NASA's NeoWs API and stores close approaches in a local SQLite database.",
      "Interactive dashboard with magnitude, velocity, diameter and distance filters, a hazard-only toggle, search and live summary metrics.",
    ],
    tags: ["Python", "Streamlit", "NASA NeoWs API", "SQLite", "Pandas", "Plotly"],
    githubLink: "https://github.com/Rithikzz/AstroTrack",
    liveLink: "",
    status: "Public repository",
    gallery: [
      {
        src: "/projects/astrotrack-dashboard.webp",
        alt: "AstroTrack dashboard showing 4,961 close approaches, 193 hazardous asteroids and a filterable table of NEOs",
        caption:
          "NASA Asteroid Tracker dashboard running locally against the repository's SQLite data.",
      },
    ],
  },
  {
    slug: "crime-record-management",
    title: "Crime Record Management System",
    shortTitle: "Crime Records",
    category: "Full Stack",
    year: "CRMS",
    cover: "/projects/crime-login.webp",
    description:
      "Full-stack crime records platform for case tracking, evidence workflows, suspect profiles, and analytics with secure authentication.",
    bullets: [
      "Role-based CRMS covering FIR workflows, cases, evidence records, suspect profiles, reports and admin controls behind JWT authentication.",
      "React + TypeScript front end with a FastAPI + PostgreSQL backend, SQLAlchemy models and Alembic migrations.",
    ],
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "JWT", "SQLAlchemy"],
    githubLink: "https://github.com/Rithikzz/crime",
    liveLink: "",
    status: "Public repository",
    gallery: [
      {
        src: "/projects/crime-login.webp",
        alt: "CRMS sign-in screen with username, password and quick role logins for admin and officers",
        caption:
          "Role-based sign-in screen — admins, investigating officers and forensic users each land in their own workspace.",
      },
    ],
  },
  {
    slug: "worker-registry",
    title: "Worker Registry",
    shortTitle: "Worker Registry",
    category: "Full Stack",
    year: "Platform",
    cover: "/projects/registry-register.webp",
    description:
      "Role-based system to manage informal workers, employers, jobs, payments, disputes, and scheme enrollment.",
    bullets: [
      "Role-based platform for workers, employers, NGOs and admins — profiles, skills, job assignment, wage payments, disputes and scheme enrolment.",
      "React + Tailwind client with an Express + MySQL backend and JWT authentication.",
    ],
    tags: ["React", "Express", "MySQL", "JWT", "Tailwind CSS"],
    githubLink: "https://github.com/Rithikzz/Registry",
    liveLink: "",
    status: "Public repository",
    gallery: [
      {
        src: "/projects/registry-register.webp",
        alt: "Worker Registry create account screen with phone, password and role selection",
        caption: "Create-account screen with worker, employer, NGO and admin roles.",
      },
      {
        src: "/projects/registry-login.webp",
        alt: "Worker Registry sign in screen with phone and password fields",
        caption: "Phone-based sign-in for the Worker Registry.",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Achievements — education, certifications, events                   */
/* ------------------------------------------------------------------ */

export const education = [
  {
    title: "B.Tech — Artificial Intelligence & Data Science",
    org: "Karunya Institute of Technology and Sciences",
    location: "Coimbatore, Tamil Nadu",
    period: "2024 — Present",
    detail: "CGPA: 7.5",
    note: "Coursework across artificial intelligence, machine learning, data science, and software engineering — applied through hands-on projects.",
  },
  {
    title: "Class XII — ISC Board",
    org: "Crescent Castel Public School",
    location: "Ooty, Tamil Nadu",
    period: "ISC",
    detail: "75%",
    note: "",
  },
];

export const certifications = [
  {
    name: "Introduction to Linux (LFS101)",
    issuer: "The Linux Foundation",
    date: "Jul 2026",
  },
  {
    name: "Full Stack Web Development Training",
    issuer: "Elevance Skills",
    date: "May 2026",
  },
  { name: "CRUD Operations in MongoDB", issuer: "MongoDB", date: "Apr 2026" },
  { name: "AWS Cloud Foundations", issuer: "AWS Academy" },
  { name: "Generative AI for Beginners", issuer: "Great Learning" },
  { name: "C Programming", issuer: "Cisco Networking Academy" },
  { name: "Python Programming", issuer: "Cisco Networking Academy" },
  { name: "Wine Quality Analysis using NumPy", issuer: "Infosys Springboard" },
  { name: "Exploratory Data Analysis", issuer: "Infosys Springboard" },
];

export const events = [
  {
    title: "HackWithAMYPO 2026",
    role: "Team LNX · Team Leader",
    date: "Sep 2026",
    detail:
      "Led Stage 1 — technical documentation and architecture for a resource-aware AI request router (local Ollama models, semantic cache, cloud fallback) paired with an offline question-variation generator.",
    tags: ["AI Infrastructure", "Local LLMs", "Semantic Cache", "Content Generation"],
  },
];

/* ------------------------------------------------------------------ */
/*  Experience                                                         */
/* ------------------------------------------------------------------ */

export const experience = [
  {
    period: "Present",
    role: "Frontend Developer",
    org: "dot.dev Club · Karunya University",
    type: "Community",
    description:
      "Building and maintaining frontend projects for the university developer community, contributing to real-world web applications and collaborative tech initiatives.",
    points: [],
    tags: ["React", "Next.js", "JavaScript", "Tailwind CSS", "Vite"],
  },
  {
    period: "May 2026 — Jul 2026",
    role: "Full Stack Web Development Intern",
    org: "Elevance Skills",
    type: "Internship",
    description:
      "Built and enhanced a YouTube-inspired video streaming platform across the full stack — from multilingual comments and premium subscriptions to real-time WebRTC calling.",
    points: [
      "Implemented a multilingual comment system with translation, moderation and like/dislike functionality.",
      "Integrated Razorpay premium subscription plans and a video-download module with free and premium access limits.",
      "Built a gesture-controlled custom video player, region-based OTP authentication, dynamic theme switching and WebRTC video calling with screen sharing and recording.",
    ],
    tags: ["React", "Node.js", "Express", "MongoDB", "Razorpay", "WebRTC", "JWT / OTP"],
  },
  {
    period: "Present",
    role: "Independent Developer",
    org: "Personal & academic projects",
    type: "Independent",
    description:
      "I design and build AI and full-stack applications end to end — data pipelines, APIs, databases, and the interfaces that tie them together.",
    points: [
      "Computer vision & multimodal systems with Python, OpenCV and PyTorch.",
      "Full-stack products with React, FastAPI, Node.js, MySQL and MongoDB.",
      "NLP tools for document analysis, summaries and clause-level Q&A.",
    ],
    tags: ["Python", "React", "FastAPI", "OpenCV"],
  },
];

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */

export const services = [
  {
    id: "web",
    index: "01",
    kicker: "Web Development",
    script: "Built end to end",
    title: "Custom business websites.",
    body: "I design and build fast, accessible websites and web applications around your business — from landing pages and portfolios to dashboards and internal tools.",
    body2:
      "Every build covers the whole stack: interface, API, database and deployment, so one developer can take an idea from first sketch to a live URL.",
    tags: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
    primary: { label: "Start a project", href: "mailto:sankarrithik5@gmail.com?subject=Project%20enquiry" },
    secondary: { label: "View projects", href: "#projects" },
    previews: [
      {
        src: "/projects/gigflow-register.webp",
        url: "gig-flow-kappa-green.vercel.app",
        label: "GigFlow — create account",
      },
      {
        src: "/projects/registry-register.webp",
        url: "github.com/Rithikzz/Registry",
        label: "Worker Registry — create account",
      },
      {
        src: "/projects/contract-dashboard.webp",
        url: "github.com/Rithikzz/AI-Contract-Risk-Analyzer",
        label: "LegalMind AI — risk dashboard",
      },
      {
        src: "/projects/resume-home.webp",
        url: "github.com/Rithikzz/Resume-Builder",
        label: "AI Resume Builder — landing page",
      },
    ],
  },
  {
    id: "ai",
    index: "02",
    kicker: "Applied AI",
    script: "Prototype to demo",
    title: "Custom AI models & vision tools.",
    body: "I build applied AI systems — real-time computer vision, document-analysis NLP and data-driven dashboards — and wrap them in interfaces people can actually use.",
    body2:
      "From YOLO-powered object detection and streaming inference APIs to contract risk analysis with clause-level summaries and Q&A.",
    tags: ["PyTorch", "OpenCV", "FastAPI", "Sentence Transformers", "Streamlit"],
    primary: { label: "Discuss an idea", href: "mailto:sankarrithik5@gmail.com?subject=AI%20project%20idea" },
    secondary: { label: "See AI projects", href: "#projects" },
    previews: [
      {
        src: "/projects/multimodal-objects.webp",
        url: "local pipeline · object detection sample",
        label: "Multimodal vision — YOLO object detection frame",
      },
      {
        src: "/projects/contract-clauses.webp",
        url: "github.com/Rithikzz/AI-Contract-Risk-Analyzer",
        label: "LegalMind AI — clause risk analysis",
      },
      {
        src: "/projects/astrotrack-dashboard.webp",
        url: "github.com/Rithikzz/AstroTrack",
        label: "AstroTrack — NASA NEO dashboard",
      },
      {
        src: "/projects/sahayak-kiosk.webp",
        url: "github.com/Rithikzz/Sahayak-prototype",
        label: "Sahayak — multilingual banking kiosk",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Publications — genuine reports / manuscripts (not peer reviewed)   */
/* ------------------------------------------------------------------ */

export const publicationsNote =
  "Research reports, manuscripts and skill-based evaluation reports I have written. These are not peer-reviewed publications.";

export const publications = [
  {
    id: "radiology-report-generation",
    year: "2026",
    kind: "Research report",
    field: "Deep Learning · Medical Imaging",
    authors: "Rithik S, Jerald Shanley A",
    title: "Radiology Report Generation",
    subtitle:
      "Turning chest X-ray images into radiology-style reports with DenseNet-121, Bahdanau attention and an LSTM decoder.",
    description:
      "An end-to-end pipeline that maps a chest X-ray to findings and impression text, evaluated with BLEU scores and a web interface for demonstration. Designed as documentation support for clinicians — not a replacement for radiologist review.",
    tags: ["DenseNet-121", "Bahdanau Attention", "LSTM", "Medical Imaging"],
    pdf: "/research/radiology-report-generation.pdf",
    pdfLabel: "Read report (PDF)",
    status: "Research report",
  },
  {
    id: "nlp-social-media",
    year: "2026",
    kind: "Skill-based evaluation report",
    field: "Natural Language Processing · 23DC2049",
    authors: "Rithik S",
    title:
      "AI-Based Social Media Content Performance Prediction and Optimization Using NLP",
    subtitle:
      "Feature engineering and XGBoost over official Instagram, YouTube and LinkedIn APIs to predict and optimise content performance.",
    description:
      "Course report exploring how creators can predict post reach using authorised platform APIs, engineered features and gradient-boosted models. Submitted October 2026.",
    tags: ["NLP", "XGBoost", "Feature Engineering", "APIs"],
    pdf: "/research/nlp-social-media-prediction.pdf",
    pdfLabel: "Read report (PDF)",
    status: "Course report",
  },
  {
    id: "reviewlens",
    year: "2026",
    kind: "Skill-based evaluation report",
    field: "Big Data Tools & Techniques · 23DC2044",
    authors: "Rithik S",
    title:
      "ReviewLens: Large-Scale Amazon Fine Food Reviews Analysis Using Hadoop MapReduce and MongoDB",
    subtitle:
      "Analysing a large product-review corpus at scale with Hadoop MapReduce and MongoDB.",
    description:
      "Course report on processing the Amazon Fine Food Reviews dataset at scale — batch analysis with Hadoop MapReduce alongside document storage and querying in MongoDB. Submitted October 2026.",
    tags: ["Hadoop", "MapReduce", "MongoDB", "Big Data"],
    pdf: "/research/reviewlens-big-data-analysis.pdf",
    pdfLabel: "Read report (PDF)",
    status: "Course report",
  },
];
