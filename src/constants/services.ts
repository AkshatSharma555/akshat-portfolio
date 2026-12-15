export const servicesHeader = {
  badge: "03 — WHAT I DO",
  title: "From ideas to real-world solutions.",
  description: "Engineering capabilities focused on building useful, reliable and maintainable digital products.",
};

type Service = {
  id: string;
  title: string;
  description: string;
};

export const servicesData = [
  {
    id: "product",
    title: "Full-Stack Product Development",
    description: "Turn product requirements into complete, usable web applications with thoughtful interfaces and reliable backend functionality.",
  },
  {
    id: "api",
    title: "Backend & API Engineering",
    description: "Build secure application logic, authentication workflows and structured APIs that support maintainable software systems.",
  },
  {
    id: "ai",
    title: "AI-Powered Applications",
    description: "Integrate intelligent features into practical products to improve user workflows and automate complex tasks.",
  },
  {
    id: "automation",
    title: "Workflow Automation",
    description: "Reduce repetitive manual work through software-driven document processing, data handling and process automation.",
  },
  {
    id: "deployment",
    title: "Cloud & Deployment",
    description: "Take applications from local development to accessible hosted environments using appropriate deployment and development workflows.",
  },
  {
    id: "architecture",
    title: "System Design & Architecture",
    description: "Break complex requirements into clear, modular and maintainable systems with thoughtfully organized application components.",
  },
] as const satisfies readonly Service[];
