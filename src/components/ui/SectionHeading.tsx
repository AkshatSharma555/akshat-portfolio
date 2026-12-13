import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useReveal } from "../../hooks/useMotion";

interface HeadingProps {
  number?: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  divider?: boolean;
  display?: boolean;
}

export function SectionHeading({ number, label, title, description, divider, display }: HeadingProps) {
  const reveal = useReveal();
  return (
    <motion.header {...reveal()} className={divider ? "border-b border-border pb-6" : undefined}>
      <p className="eyebrow label">{number && <><span>{number}</span><span aria-hidden="true">—</span></>}{label}</p>
      <h2 className={display ? "type-display mt-4" : "type-section mt-4"}>{title}</h2>
      {description && <p className="description mt-4">{description}</p>}
    </motion.header>
  );
}
