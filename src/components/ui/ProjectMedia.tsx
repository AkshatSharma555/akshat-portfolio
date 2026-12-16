import { useState } from "react";
import { Braces, FileText, House, Layers, LockKeyhole, MessagesSquare, Newspaper, Vault } from "lucide-react";
import { FiGithub, FiExternalLink, FiYoutube } from "react-icons/fi";
import { hasProjectImage, type ProjectType } from "../../constants/projects";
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

export function ProjectPreview({ project }: { project: ProjectType }) {
  const { cover, id } = project;
  const [failed, setFailed] = useState<string>();
  if (hasProjectImage(cover.file) && failed !== cover.file) {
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
      <Icon size={42} strokeWidth={1.55} />
    </div>
  );
}

const actions = [
  { key: "github", label: "Code", icon: FiGithub },
  { key: "live", label: "Live Demo", icon: FiExternalLink },
  { key: "video", label: "Demo Video", icon: FiYoutube },
] as const;

export function ProjectActions({ project }: { project: ProjectType }) {
  const links = actions.map(({ key, label, icon: Icon }) => {
    const href = project.links?.[key];
    if (!href || !URL.canParse(href) || new URL(href).protocol !== "https:") return null;
    return (
      <a key={key} href={href} target="_blank" rel="noopener noreferrer"
        title={label} className="inline-action" aria-label={label + " for " + project.title}>
        <Icon size={17} aria-hidden="true" /><span>{label}</span>
      </a>
    );
  });
  return links.some(Boolean) ? <div className="work-actions">{links}</div> : null;
}
