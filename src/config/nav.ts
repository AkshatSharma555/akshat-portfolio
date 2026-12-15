// Enable planned destinations only when their sections are published.
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills", planned: true },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience", planned: true },
  { label: "Achievements", href: "#achievements", planned: true },
  { label: "Contact", href: "#contact", planned: true },
].filter(link => !link.planned);
