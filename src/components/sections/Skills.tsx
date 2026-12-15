import { Braces, BrainCircuit, Cloud, Database, Monitor, Network, Server, Wrench } from "lucide-react";
import { skills, skillsHeader } from "../../constants/skills";
import { headingLabel } from "../../utils/headingLabel";
import { Section } from "../layout/Section";
import { SectionHeading } from "../ui/SectionHeading";
import "./skills.css";

const icons = {
  languages: Braces, frontend: Monitor, backend: Server, databases: Database,
  ai: BrainCircuit, cloud: Cloud, toolkit: Wrench, foundations: Network,
};

export const Skills = () => {
  return (
    <Section id="skills" contentClassName="grid gap-8">
      <SectionHeading {...headingLabel(skillsHeader.badge)} title={skillsHeader.title}
        description={skillsHeader.description} />
      <div className="skill-grid">
        {skills.map(({ id, title, items }) => {
          const Icon = icons[id];
          return (
            <article key={id} aria-labelledby={id + "-skills"}>
              <h3 id={id + "-skills"} className="type-card">
                <Icon aria-hidden="true" size={21} strokeWidth={1.75} />{title}
              </h3>
              <ul>
                {items.map(item => <li className="tech-badge" key={item}>{item}</li>)}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
};
