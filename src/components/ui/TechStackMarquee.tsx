import { useRef } from "react";
import { useInView } from "framer-motion";
import { useStaticMotion } from "../../hooks/useMotion";
import { 
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiTypescript, 
  SiDocker, SiMysql, SiGit, SiGithub, 
  SiPostman, SiFigma, SiCanva, SiPython, SiTailwindcss 
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";

/* ==========================================
   TECHNOLOGY DATA LIST
========================================== */
const technologies = [
  { name: "React", icon: SiReact },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express.js", icon: SiExpress },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Java", icon: FaJava },
  { name: "TypeScript", icon: SiTypescript },
  { name: "AWS", icon: FaAws },
  { name: "Docker", icon: SiDocker },
  { name: "MySQL", icon: SiMysql },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "Postman", icon: SiPostman },
  { name: "Figma", icon: SiFigma },
  { name: "Canva", icon: SiCanva },
  { name: "Python", icon: SiPython },
  { name: "Tailwind CSS", icon: SiTailwindcss },
];

export const TechStackMarquee = () => {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const still = useStaticMotion();
  return (
    <div ref={ref} className="shell overflow-hidden py-4" role="group" aria-label="Technology stack">
      <div className={still ? "" : "stack-track"} data-idle={!visible}>
        {(still ? [0] : [0, 1]).map(copy => (
          <ul key={copy} aria-hidden={copy === 1}
            className={still ? "flex flex-wrap justify-center gap-3" : "flex gap-4 pr-4"}>
            {technologies.map(tech => (
              <li key={tech.name} className="tech-badge text-sm px-4 py-2 whitespace-nowrap">
                <tech.icon aria-hidden="true" size={18} />{tech.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};
