import { projectsHeader, projectsData } from "../../constants/projects";
import { headingLabel } from "../../utils/headingLabel";
import { Section } from "../layout/Section";
import { ProjectCard } from "../ui/ProjectCard";
import { SectionHeading } from "../ui/SectionHeading";
import "./projects.css";

export const Projects = () => (
  <Section id="projects" contentClassName="grid gap-8">
    <SectionHeading {...headingLabel(projectsHeader.badge)} title={projectsHeader.title}
      description={projectsHeader.description} />
    <div className="work-showcase">
      {projectsData.map(project => <ProjectCard project={project} key={project.id} />)}
    </div>
  </Section>
);
