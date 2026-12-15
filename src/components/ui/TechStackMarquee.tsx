import { useRef } from "react";
import { useInView } from "framer-motion";
import { useStaticMotion } from "../../hooks/useMotion";
import { SiReact, SiNodedotjs, SiExpress, SiMongodb, SiTypescript, SiMysql,
  SiGit, SiGithub, SiPostman, SiFigma, SiPython, SiTailwindcss } from "react-icons/si";
import { FaJava } from "react-icons/fa";
import type { IconType } from "react-icons";
import { skills, type SkillName } from "../../constants/skills";

// Only catalog entries with a selected icon appear in the landing preview.
const preview: Partial<Record<SkillName, IconType>> = {
  "React.js": SiReact, "Node.js": SiNodedotjs, "Express.js": SiExpress,
  MongoDB: SiMongodb, Java: FaJava, TypeScript: SiTypescript, MySQL: SiMysql,
  Git: SiGit, GitHub: SiGithub, Postman: SiPostman, Figma: SiFigma,
  Python: SiPython, "Tailwind CSS": SiTailwindcss,
};

const technologies = skills.flatMap(({ items }) =>
  items.flatMap(name => {
    const icon = preview[name];
    return icon ? [{ name, icon }] : [];
  })
);

export const TechStackMarquee = () => {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const still = useStaticMotion();
  return (
    <div ref={ref} className="shell technology-band" role="group" aria-label="Technology stack">
      <div className={still ? "stack-static" : "stack-track"} data-idle={!visible}>
        {(still ? [0] : [0, 1]).map(copy => (
          <ul key={copy} aria-hidden={copy === 1}
            className={still ? "flex flex-wrap justify-center gap-3" : "flex gap-9 pr-9"}>
            {technologies.map(tech => (
              <li key={tech.name} className="stack-item">
                <tech.icon aria-hidden="true" size={21} />{tech.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};
