export const academic = {
  degree: "Bachelor of Engineering",
  branch: "Information Technology",
  institution: "SIES Graduate School of Technology",
  location: "Navi Mumbai, India",
  duration: "2023–2027",
  cgpa: "9.575/10",
} as const;

export const about = {
  badge: "01 — BEHIND THE CODE",
  title: "An engineer by curiosity.",
  emphasis: "A builder by choice.",
  description: "A little about my journey, the way I think, and what drives me to build.",
  journey: [
    `I’m an ${academic.branch} engineering student. I started with Java and programming fundamentals, then moved into full-stack development, automation, AI-powered applications, and cloud technologies.`,
    "I’m particularly interested in what happens beyond the interface, from backend architecture and databases to deployment and long-term maintainability.",
  ],
  focus: ["Scalable System Design", "Cloud & DevOps", "AI-powered Systems", "Backend Architecture"],
  stages: ["Think", "Build", "Ship", "Improve"],
  philosophy: "Understand the problem. Build thoughtfully. Deliver reliably. Improve continuously.",
} as const;
