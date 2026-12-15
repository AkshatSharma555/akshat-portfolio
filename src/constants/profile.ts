export type Resume = { kind: "download" | "viewer"; href: string };
type Profile = {
  name: string;
  headline: string;
  introduction: string;
  availability?: string;
  location?: string;
  portrait: string;
  resume?: Resume;
  socials: { label: "GitHub" | "LinkedIn" | "LeetCode" | "Email"; href: string }[];
  work: { label: string; href: string };
};

export const metrics = {
  dsa: { value: "700+", label: "DSA Problems" },
  cgpa: { value: "9.575/10", label: "CGPA" },
  projects: { value: "10+", label: "Projects" },
};

const base = import.meta.env.BASE_URL;
const resumePath: string | null = import.meta.env.PUBLIC_RESUME;

export const profile: Profile = {
  name: "Akshat Sharma",
  headline: "Software Engineer & AI Builder",
  location: "Mumbai, India",
  availability: "Open to meaningful collaborations",
  introduction: "I build intelligent, scalable, and user-centric digital products at the intersection of software engineering, artificial intelligence, and modern web technologies.",
  portrait: base + "images/hero-portrait.png",
  resume: resumePath ? { kind: "download", href: base + resumePath } : undefined,
  work: { label: "Explore My Work", href: "#projects" },
  socials: [
    { label: "GitHub", href: "https://github.com/AkshatSharma555" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/akshat-sharma-6664422b3" },
    { label: "LeetCode", href: "https://leetcode.com/u/Akshat_Sharma_518/" },
    { label: "Email", href: "mailto:s.akshat340@gmail.com" },
  ],
};
