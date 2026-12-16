export type ImageType = "screenshot" | "artwork" | "concept" | "architecture";

export interface ProjectImage {
  file: string;
  type: ImageType;
  alt: string;
}

export interface ProjectType {
  id: string;
  slug: string;
  order: number;
  title: string;
  subtitle?: string;
  category: string;
  status?: string;
  distinction?: string;
  featured: "flagship" | "featured" | "standard";
  visibility: "public" | "draft";
  description: string;
  implementedTechnologies: string[];
  plannedTechnologies?: string[];
  domains?: string[];
  cover: ProjectImage;
  gallery?: ProjectImage[];
  links?: Partial<Record<"github" | "live" | "video", string>>;
  details?: {
    overview?: string;
    problem?: string;
    solution?: string;
    features?: string[];
    architecture?: string[];
    contributions?: string[];
    challenges?: string[];
    achievements?: string[];
    testing?: string[];
    deployment?: string;
    limitations?: string[];
  };
}

export const projectsHeader = {
  badge: "04 — FEATURED WORK",
  title: "Engineering in action.",
  description: "Selected products and engineering solutions.",
};

const images: string[] = import.meta.env.PROJECT_IMAGES;

export function hasProjectImage(file: string) {
  return images.includes(file);
}

const catalog: ProjectType[] = [
  {
    id: "project-atlas",
    slug: "project-atlas",
    order: 1,
    title: "Project Atlas",
    category: "Cloud Infrastructure & AIOps",
    featured: "flagship",
    visibility: "public",
    description: "Atlas is an AI platform in development for investigating cloud incidents across microservices. It’s designed to connect logs and metrics, detect anomalies, rank likely causes and explain the evidence behind each recommendation. Engineers make the final call.",
    implementedTechnologies: [],
    cover: {
      file: "project-atlas.webp",
      type: "architecture",
      alt: "Proposed Atlas pipeline from service telemetry to a recommendation reviewed by an engineer",
    },
    subtitle: "AI-Powered Cloud Infrastructure Decision Intelligence Platform",
    status: "Active Development",
    distinction: "Flagship Final Year Project",
    domains: ["Observability", "Incident analysis", "Explainable AI"],
    plannedTechnologies: ["Python", "React.js", "Docker", "Docker Compose", "Prometheus", "Grafana", "Scikit-learn", "NetworkX", "LLM APIs", "Python-based backend APIs"],
    details: {
      overview: "Atlas is being developed as a decision support layer alongside existing monitoring tools.",
      problem: "Incident evidence can be scattered across interdependent services.",
      solution: "Correlate telemetry and service dependencies to suggest possible causes and actions for human review.",
      architecture: ["Containerized microservices testbed", "Telemetry collection", "Normalization", "Event correlation", "Dependency and context analysis", "Anomaly detection", "Root cause ranking", "Evidence synthesis", "LLM recommendations", "Human review dashboard"],
    },
  },
  {
    id: "engiverse",
    slug: "engiverse",
    order: 2,
    title: "EngiVerse",
    category: "Full-Stack & AI Platform",
    featured: "featured",
    visibility: "public",
    description: "Engineering students can practice AI mock interviews, refine their resumes and explore jobs in one workspace. They can also exchange skills through task offers, message peers and collaborate on a shared whiteboard.",
    implementedTechnologies: ["React.js", "Node.js", "MongoDB", "Socket.io", "Firebase", "Express.js", "Cohere"],
    cover: {
      file: "engiverse.png",
      type: "screenshot",
      alt: "EngiVerse landing page with its student dashboard entry point",
    },
    links: {
      github: "https://github.com/AkshatSharma555/EngiVerse",
      live: "https://engiverse-ten.vercel.app",
      video: "https://youtu.be/29wNNnYij68",
    },
    details: {
      solution: "An interview controller uses Cohere for mock interviews. Task offers connect peers, who can move from messaging to a synchronized drawing board without leaving the workspace.",
      problem: "Career preparation and peer collaboration span several tools.",
      features: ["Interview history and reports", "Job listings", "Task offers", "Shared drawing and messaging"],
      architecture: ["React client", "Express API and MongoDB models", "Socket.io messaging", "Firebase board synchronization"],
    },
  },
  {
    id: "wordautomate",
    slug: "wordautomate",
    order: 3,
    title: "WordAutomate",
    category: "Document Automation",
    featured: "featured",
    visibility: "public",
    description: "A student signs in with Microsoft, uploads a Word template and selects classmates. WordAutomate fills the placeholders with each student’s details, generates personalized academic PDFs in batches and organizes the files for sharing.",
    implementedTechnologies: ["React.js", "MSAL", "Docxtemplater", "Node.js", "MongoDB", "Express.js"],
    cover: {
      file: "wordautomate.png",
      type: "screenshot",
      alt: "WordAutomate home page introducing the lab documentation generator",
    },
    links: {
      github: "https://github.com/AkshatSharma555/WordAutomate",
      live: "https://word-automate.vercel.app",
    },
    details: {
      features: ["Microsoft sign-in with an MSAL popup", "Per-student placeholder replacement with Docxtemplater", "Batch PDF generation and a shared file workspace"],
      problem: "Editing a separate copy of the same academic template for each student is repetitive.",
      solution: "Render one document per selected student and share the generated files through a workspace.",
      architecture: ["Microsoft sign-in", "Client batch loop", "DOCX rendering", "PDF conversion and file storage"],
    },
  },
  {
    id: "smart-vault",
    slug: "smart-vault-os",
    order: 4,
    title: "Smart Vault OS",
    category: "IoT & Security",
    featured: "standard",
    visibility: "public",
    description: "A web dashboard for a fingerprint-operated vault. Owners can review access logs, check device health and request remote access. The backend records events in Firebase and sends security alerts through Telegram.",
    implementedTechnologies: ["Firebase", "Node.js", "React.js", "Express.js"],
    cover: {
      file: "smart-vault-os.webp",
      type: "concept",
      alt: "Smart Vault OS project illustration",
    },
    links: {
      github: "https://github.com/AkshatSharma555/smart-vault-system",
      video: "https://youtu.be/j0hKNxp_IzY?si=qsdx6nrNR4wB1tRW",
    },
    details: {
      problem: "A vault owner away from the device needs to check its condition and review past access attempts.",
      solution: "The dashboard separates health checks and remote requests from the event history. Owners can export the log as CSV for later review.",
      architecture: ["React dashboard for commands and health checks", "Node.js and Express controllers for vault events", "Firebase event records and Telegram notifications"],
      features: ["Device health", "Event log export", "Remote commands", "Telegram alerts"],
    },
  },
  {
    id: "my-estate-portal",
    slug: "my-estate-portal",
    order: 5,
    title: "My Estate Portal",
    category: "Full-Stack Web Application",
    featured: "standard",
    visibility: "public",
    description: "Visitors can browse property listings and send inquiries. An authenticated admin workspace brings those inquiries together with listing management, including image uploads to Cloudinary.",
    implementedTechnologies: ["React.js", "Express.js", "MongoDB", "Cloudinary", "Node.js"],
    cover: {
      file: "my-estate-portal.webp",
      type: "concept",
      alt: "My Estate Portal project illustration",
    },
    links: {
      github: "https://github.com/AkshatSharma555/my-estate-portal",
      live: "https://my-estate-portal.vercel.app",
    },
    details: {
      problem: "A property listing needs to stay current while the people managing it keep track of prospective buyers’ questions.",
      solution: "Visitors use a public catalog and inquiry form. Administrators sign in to publish or remove listings and review messages.",
      architecture: ["React listing and administration views", "Express routes for listings and inquiries", "MongoDB records and Cloudinary image storage"],
      features: ["Property listings", "Image uploads", "Inquiry management"],
    },
  },
  {
    id: "ai-news-summarizer",
    slug: "ai-news-summarizer",
    order: 6,
    title: "AI News Summarizer",
    category: "Artificial Intelligence",
    featured: "standard",
    visibility: "public",
    description: "Readers can scan article summaries, check sentiment and request translations. A Python API handles language processing while the React interface lets readers bookmark stories for later.",
    implementedTechnologies: ["Python", "FastAPI", "React.js", "Transformers", "VADER"],
    cover: {
      file: "ai-news-summarizer.webp",
      type: "concept",
      alt: "AI News Summarizer project illustration",
    },
    links: {
      github: "https://github.com/AkshatSharma555/AI-news-summarizer",
    },
    distinction: "1st Place — INNOSPARK 2025 Ideathon",
    details: {
      problem: "Following a stream of long articles takes time, especially when readers encounter unfamiliar languages.",
      solution: "The API summarizes retrieved stories and scores sentiment with VADER. Translation is optional, and the browser stores bookmarks so readers can return to a story.",
      features: ["Article summaries", "Sentiment scores", "On-demand translation and local bookmarks"],
      architecture: ["FastAPI news retrieval", "Summarization and sentiment analysis", "Optional translation", "Browser bookmarks"],
    },
  },
  {
    id: "ai-resume-builder",
    slug: "ai-resume-builder",
    order: 7,
    title: "AI Resume Builder",
    category: "AI Productivity",
    featured: "standard",
    visibility: "public",
    description: "Edit a resume section by section, try different templates and preview changes as you write. AI assistance revises professional summaries and job descriptions, with PDF export through the browser’s print dialog.",
    implementedTechnologies: ["React.js", "Node.js", "MongoDB", "Express.js"],
    cover: {
      file: "ai-resume-builder.webp",
      type: "concept",
      alt: "AI Resume Builder project illustration",
    },
    links: {
      github: "https://github.com/AkshatSharma555/ai-resume-builder",
      live: "https://ai-resume-builder-murex-one.vercel.app",
    },
    details: {
      problem: "Changing the format of a resume can interrupt the work of revising individual entries.",
      solution: "The editor keeps content separate from the chosen template. Writers can request revisions for a summary or job description and check the result in the preview before printing.",
      architecture: ["React section editor and live preview", "Express handlers for AI assistance and saved resumes", "Browser print dialog for PDF export"],
      features: ["Template selection", "Summary and experience editing", "Preview and print", "Visibility settings"],
    },
  },
  {
    id: "whatsapp-analyzer",
    slug: "whatsapp-chat-analyzer",
    order: 8,
    title: "WhatsApp Chat Analyzer",
    category: "Data Analytics & NLP",
    featured: "standard",
    visibility: "public",
    description: "Turn an exported WhatsApp chat into daily and monthly activity charts. Explore when conversations peak, which words and emojis recur, and how sentiment varies across messages.",
    implementedTechnologies: ["Python", "Streamlit", "NLP", "Matplotlib"],
    cover: {
      file: "whatsapp-chat-analyzer.webp",
      type: "concept",
      alt: "WhatsApp Chat Analyzer project illustration",
    },
    links: {
      github: "https://github.com/AkshatSharma555/whatsapp-chat-analyzer",
      live: "https://whatsapp-chat-analyzer-nvh5sfm45pwjntt3vpgvkk.streamlit.app",
    },
    details: {
      problem: "A chronological chat export makes it difficult to compare patterns across days or months.",
      solution: "Python preprocessing turns messages into data for activity and language analysis. Streamlit displays timelines alongside frequency charts and heatmaps.",
      architecture: ["Chat export preprocessing", "Aggregation by time and message content", "Streamlit dashboard and Matplotlib charts"],
      features: ["Timeline aggregation", "Activity heatmaps", "Emoji frequency", "Sentiment analysis"],
    },
  },
  {
    id: "mern-auth",
    slug: "mern-authentication-system",
    order: 9,
    title: "MERN Authentication System",
    category: "Backend & Authentication",
    featured: "standard",
    visibility: "public",
    description: "A reusable account flow covering registration, sign-in, email verification and password recovery. The server hashes passwords and checks signed tokens before allowing access to protected account data.",
    implementedTechnologies: ["React.js", "Express.js", "JWT", "bcryptjs", "Node.js", "MongoDB"],
    cover: {
      file: "mern-authentication-system.webp",
      type: "concept",
      alt: "MERN Authentication System project illustration",
    },
    links: {
      github: "https://github.com/AkshatSharma555/mern-authentication-system",
    },
    details: {
      problem: "Account access needs to cover forgotten passwords and unverified email addresses as well as normal sign-in.",
      solution: "The server uses bcryptjs for password hashing. After sign-in, middleware verifies the signed token before an account request reaches the protected controller.",
      architecture: ["React account forms", "Express routes and JWT middleware", "Account controllers and MongoDB records"],
      features: ["Email verification", "Password reset", "Token checks"],
    },
  },
  {
    id: "js-mini-projects",
    slug: "javascript-mini-projects",
    order: 10,
    title: "JavaScript Mini-Projects",
    category: "Frontend Development",
    featured: "standard",
    visibility: "public",
    description: "Small browser apps explore how events update the interface. Try quiz scoring, drag-and-drop cards, an expense tracker with local storage and a recipe finder that renders search results.",
    implementedTechnologies: ["JavaScript", "HTML5", "CSS3"],
    cover: {
      file: "javascript-mini-projects.webp",
      type: "concept",
      alt: "JavaScript Mini-Projects project illustration",
    },
    links: {
      github: "https://github.com/AkshatSharma555/BasicProjects",
    },
    details: {
      problem: "Different browser interactions need different ways to keep what the user sees in sync with what they just did.",
      solution: "The quiz updates its score in response to answers. The expense tracker saves entries in local storage, while the recipe finder turns search results into visible items.",
      architecture: ["HTML and CSS interfaces", "JavaScript event handlers and DOM updates", "Local storage in the expense tracker"],
      features: ["Quiz scoring", "Drag and drop", "Expense tracking", "Recipe search"],
    },
  },
];

// The explicit editorial order is shared by the carousel, gallery and case studies.
export const projectsData = catalog
  .filter(project => project.visibility === "public")
  .sort((a, b) => a.order - b.order);
