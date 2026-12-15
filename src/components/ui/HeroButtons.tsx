import { ArrowDownRight, Download, ExternalLink } from "lucide-react";
import { profile, type Resume } from "../../constants/profile";

export function ResumeLink({ resume, compact, onClick }: {
  resume?: Resume;
  compact?: boolean;
  onClick?: () => void;
}) {
  if (!resume) return null;
  const local = resume.kind === "download";
  const label = local ? "Download Resume" : "View Resume";
  const Icon = local ? Download : ExternalLink;
  return (
    <a href={resume.href} aria-label={label} onClick={onClick}
      {...(local ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
      className={compact ? "btn nav-resume" : "btn btn-secondary"}>
      {compact && local ? "Resume" : label}
      <Icon size={16} aria-hidden="true" />
    </a>
  );
}

export function HeroButtons() {
  return (
    <div className="hero-actions">
      <a className="btn btn-primary" href={profile.work.href}>
        {profile.work.label} <ArrowDownRight aria-hidden="true" size={18} />
      </a>
      <ResumeLink resume={profile.resume} />
    </div>
  );
}
