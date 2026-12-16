import { ArrowUpRight } from "lucide-react";
import type { ProjectType } from "../../constants/projects";
import { ProjectActions, ProjectPreview } from "./ProjectMedia";

export function ProjectCard({ project, gallery = false }: { project: ProjectType; gallery?: boolean }) {
  const { id, title, category, status, distinction, featured, description } = project;
  const Heading = gallery ? "h2" : "h3";
  const tags = project.domains ?? project.implementedTechnologies.slice(0, 3);
  return (
    <article aria-labelledby={"title-" + id} className={"work-card surface-card work-" + featured}>
      <div className="work-media">
        <ProjectPreview project={project} />
        {distinction && <span className="work-distinction">{distinction}</span>}
      </div>
      <div className="work-body">
        <p className="label">{category}</p>
        <Heading id={"title-" + id} className="type-card">{title}</Heading>
        {status && <p className="work-status">{status}</p>}
        <p className="work-copy">{description}</p>
        {tags.length > 0 && (
          <ul aria-label={project.domains ? "Project focus" : "Selected technologies"}>
            {tags.map(tag => <li key={tag} className="tech-badge">{tag}</li>)}
          </ul>
        )}
        <div className="work-footer">
          <a className="work-open" id={"open-" + id} href={"/projects/" + project.slug} aria-label={"View Project: " + title}>
            View Project <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <ProjectActions project={project} />
        </div>
      </div>
    </article>
  );
}
