export const skillsHeader = {
  badge: "02 — TECHNICAL ARSENAL",
  title: "The tools behind what I build.",
  description: "Technologies and engineering fundamentals I use to turn ideas into working software.",
};

type SkillCategory = {
  id: string;
  title: string;
  items: readonly string[];
};

export const skills = [
  {
    id: "languages",
    title: "Programming Languages",
    items: ["Java", "JavaScript", "Python", "SQL"],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    items: ["React.js", "TypeScript", "Tailwind CSS", "Redux", "HTML5", "CSS3"],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    items: ["Node.js", "Express.js", "FastAPI", "RESTful APIs", "JWT Authentication", "Socket.io"],
  },
  {
    id: "databases",
    title: "Databases",
    items: ["MongoDB", "MySQL", "Firebase Realtime Database", "Mongoose"],
  },
  {
    id: "ai",
    title: "AI & Intelligent Systems",
    items: ["Gemini API", "Natural Language Processing", "AI Workflow Automation", "Machine Learning fundamentals"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    items: ["AWS Fundamentals", "Microsoft Azure", "Vercel", "Render", "Cloudflare", "GitHub Actions"],
  },
  {
    id: "toolkit",
    title: "Developer Toolkit",
    items: ["Git", "GitHub", "VS Code", "Postman", "Figma", "IntelliJ IDEA"],
  },
  {
    id: "foundations",
    title: "Computer Science Fundamentals",
    items: ["Data Structures & Algorithms", "Object-Oriented Programming", "Database Management Systems", "Operating Systems", "Computer Networks"],
  },
] as const satisfies readonly SkillCategory[];

export type SkillName = typeof skills[number]["items"][number];
