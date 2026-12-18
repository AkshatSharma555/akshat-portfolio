export interface Credential {
  kind: "Certificate" | "Award" | "Appreciation";
  pdf: string;
  aspectRatio: number;
}

export interface Internship {
  id: string;
  organization: string;
  initials: string;
  organizationUrl?: string;
  role: string;
  responsibility?: string;
  dates: string;
  duration?: string;
  location: string;
  status: "Completed";
  project?: string;
  summary: string;
  contributions: string[];
  technologies: string[];
  recognition?: string;
  credentials: Credential[];
}

// Only include approved original PDFs present at startup or build.
const available: string[] = import.meta.env.CREDENTIALS;
function credential(key: string, aspectRatio: number, kind: Credential["kind"] = "Certificate"): Credential[] {
  if (!available.includes(key)) return [];
  return [{ kind, aspectRatio, pdf: import.meta.env.BASE_URL + "credentials/" + key + ".pdf" }];
}

export const experienceHeader = {
  number: "05",
  label: "PROFESSIONAL EXPERIENCE",
  title: "Beyond the classroom.",
  description: "Document automation, web platforms and AI.",
};

// Public internships in reverse chronological order. The first record opens by default.
export const internships: Internship[] = [
  {
    id: "muquestionpapers",
    initials: "MU",
    organization: "MUQuestionPapers.com",
    organizationUrl: "https://www.linkedin.com/company/muquestionpapers/",
    role: "DevOps & Automation Engineer Intern",
    responsibility: "Project Lead",
    dates: "March 2026 – July 2026",
    duration: "120 days",
    location: "Remote",
    status: "Completed",
    summary: "Led teams automating academic document processing and platform deployments.",
    contributions: [
      "Led three divisions covering AI data extraction, automated solution generation and PDF watermark removal.",
      "Built Python and AI pipelines to convert unstructured university documents into JSON datasets.",
      "Integrated the data into a MERN platform to improve rendering and stability.",
      "Coordinated team communication and SOPs, reviewed pull requests and resolved Git merge conflicts.",
      "Managed GitHub workflows and deployments on Vercel, Render and Cloudflare.",
    ],
    technologies: ["Python", "MERN Stack", "Generative AI", "GitHub", "Vercel", "Render", "Cloudflare"],
    recognition: "Emerging Leadership Excellence Intern Award",
    credentials: [...credential("muquestionpapers", 792 / 612), ...credential("muquestionpapers-award", 842.25 / 595.5, "Award")],
  },
  {
    id: "sies",
    initials: "SG",
    organization: "SIES Graduate School of Technology",
    role: "Frontend Web Developer Intern",
    dates: "July 2025 – January 2026",
    location: "Navi Mumbai, India",
    status: "Completed",
    project: "Institutional Alumni Portal",
    summary: "Helped design and build the institution’s Alumni Portal, from interactive prototypes to responsive pages connected to backend APIs.",
    contributions: [
      "Designed interfaces and interactive prototypes in Figma.",
      "Developed responsive React components with Tailwind CSS.",
      "Worked with backend developers to integrate REST APIs and support reliable data flow.",
      "Improved frontend performance, accessibility and cross-browser compatibility.",
      "Established reusable component patterns to make the portal easier to maintain and extend.",
    ],
    technologies: ["React.js", "Tailwind CSS", "REST APIs", "Figma", "Responsive Web Design"],
    credentials: credential("sies", 842 / 595),
  },
  {
    id: "nelumbus",
    initials: "NT",
    organization: "Nelumbus Technologies LLP",
    role: "Java Developer Intern",
    dates: "June 2025 – July 2025",
    location: "Remote",
    status: "Completed",
    project: "DocAI — AI-Powered Document Interaction Platform",
    summary: "Helped build DocAI, a platform that uses retrieval-augmented generation to answer questions about uploaded PDFs and website content.",
    contributions: [
      "Developed Java and Spring Boot services for PDF processing and website extraction using OpenPDF and Jsoup.",
      "Integrated Cohere Embed v3 and Pinecone for semantic search and a Cohere language model for response generation.",
      "Contributed to role-based authentication with Node.js, Express.js, JWT and MongoDB.",
      "Built React chat interfaces and connected them to backend services with Axios.",
      "Contributed to REST API design, modular services and multi-port deployment configuration.",
    ],
    technologies: ["Java", "Spring Boot", "React.js", "Node.js", "MongoDB", "Cohere", "Pinecone"],
    credentials: credential("nelumbus", 596 / 842),
  },
];
