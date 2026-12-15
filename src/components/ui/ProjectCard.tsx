import { useState } from "react";
import { Braces, FileText, House, Layers, LockKeyhole, MessagesSquare, Newspaper, Vault } from "lucide-react";
import { FiGithub, FiExternalLink, FiYoutube } from "react-icons/fi";
import type { ProjectType } from "../../constants/projects";
import { AtlasArchitecture } from "./AtlasArchitecture";

const artwork: Record<string, typeof Layers> = {
  "smart-vault": Vault,
  "my-estate-portal": House,
  "ai-news-summarizer": Newspaper,
  "ai-resume-builder": FileText,
  "whatsapp-analyzer": MessagesSquare,
  "mern-auth": LockKeyhole,
  "js-mini-projects": Braces,
};

function ProjectPreview({ project }: { project: ProjectType }) {
  const { cover, id } = project;
  const [failed, setFailed] = useState<string>();
  if (cover.available && failed !== cover.file) {
    return (
      <div className="work-image" data-image-type={cover.type}>
        <img src={import.meta.env.BASE_URL + "images/projects/" + cover.file}
          alt={cover.alt} loading="lazy" width={1600} height={900}
          onError={() => setFailed(cover.file)} />
        {cover.type !== "screenshot" && <span className="badge">
          {cover.type === "architecture" ? "Architecture illustration" : cover.type === "artwork" ? "Promotional artwork" : "Concept visualization"}
        </span>}
      </div>
    );
  }
  if (id === "project-atlas") return <AtlasArchitecture />;
  const Icon = artwork[id] ?? Layers;
  return (
    <div className="work-art" aria-hidden="true">
      <Icon size={32} strokeWidth={1.55} />
    </div>
  );
}

const actions = [
  { key: "github", label: "Code", icon: FiGithub },
  { key: "live", label: "Live Demo", icon: FiExternalLink },
  { key: "video", label: "Demo Video", icon: FiYoutube },
] as const;

function ProjectActions({ project }: { project: ProjectType }) {
  const links = actions.map(({ key, label, icon: Icon }) => {
    const href = project.links?.[key];
    if (!href || !URL.canParse(href) || new URL(href).protocol !== "https:") return null;
    return (
      <a key={key} href={href} target="_blank" rel="noopener noreferrer"
        className="inline-action" aria-label={label + " for " + project.title}>
        <Icon size={16} aria-hidden="true" /><span>{label}</span>
      </a>
    );
  });
  return links.some(Boolean) ? <div className="work-actions">{links}</div> : null;
}

export function ProjectCard({ project }: { project: ProjectType }) {
  const { id, title, category, status, distinction, featured, description } = project;
  const tags = project.domains ?? project.implementedTechnologies.slice(0, 4);
  return (
    <article aria-labelledby={"title-" + id} className={"work-card work-" + featured}>
      <ProjectPreview project={project} />
      <div className="work-identity">
        <p className="label">{category}</p>
        <h3 id={"title-" + id} className="type-card">{title}</h3>
        {(status || distinction) && (
          <div className="work-note">
            {status && <span className="work-status">{status}</span>}
            {distinction && <span>{distinction}</span>}
          </div>
        )}
      </div>
      <div className="work-body">
        <p className="support">{description}</p>
        {tags.length > 0 && (
          <ul aria-label={project.domains ? "Project focus" : "Selected technologies"}>
            {tags.map(tag => <li key={tag} className="tech-badge">{tag}</li>)}
          </ul>
        )}
      </div>
      <ProjectActions project={project} />
    </article>
  );
}
