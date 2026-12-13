import { useState } from "react";
import { useReveal } from "../../hooks/useMotion";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiYoutube, FiLayers } from "react-icons/fi";
import type { ProjectType } from "../../constants/projects";

export const ProjectCard = ({ project, index }: { project: ProjectType; index: number }) => {
  const reveal = useReveal();
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article {...reveal(index)}
      className="surface-card group shrink-0 w-full sm:w-[360px] lg:w-[calc((100%-48px)/3)] flex flex-col overflow-hidden snap-start"
    >
      {/* Thumbnail Area */}
      <div className="relative w-full aspect-video bg-muted overflow-hidden border-b border-border shrink-0">
        {project.badge && (
          <div className="badge absolute top-3 right-3 z-10 shadow-sm">
            {project.badge}
          </div>
        )}

        {project.thumbnail && !imgError ? (
          <img
            src={project.thumbnail}
            loading="lazy"
            alt={project.title + " preview"}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
          />
        ) : (
          <div className="empty-state">
            <div className="rounded-control bg-accent-subtle p-3">
              <FiLayers aria-hidden="true" className="w-5 h-5" />
            </div>
            <span className="meta">
              Preview unavailable
            </span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-5 xl:p-6 flex flex-col flex-grow gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="type-card group-hover:text-accent-ink transition-colors">
            {project.title}
          </h3>
          <p className="support">
            {project.description}
          </p>
        </div>

        {/* Pill Tech Tags */}
        <div className="flex flex-wrap gap-2 mt-auto pt-2">
          {project.techStack.slice(0, 4).map((tech, i) => (
            <span
              key={i}
              className="tech-badge"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="tech-badge">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-x-4 pt-2 border-t border-border">
          {project.links.github && (
            <a
              href={project.links.github}
              aria-label={"Code for " + project.title}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action"
            >
              <FiGithub aria-hidden="true" className="w-4 h-4" /> Code
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              aria-label={"Live Demo for " + project.title}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action"
            >
              <FiExternalLink aria-hidden="true" className="w-4 h-4" /> Live Demo
            </a>
          )}
          {project.links.video && (
            <a
              href={project.links.video}
              aria-label={"Demo Video for " + project.title}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action"
            >
              <FiYoutube aria-hidden="true" className="w-4 h-4" /> Demo Video
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};
