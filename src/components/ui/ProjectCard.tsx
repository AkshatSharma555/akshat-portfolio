import { useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiYoutube, FiLayers } from "react-icons/fi";
import type { ProjectType } from "../../constants/projects";

export const ProjectCard = ({ project, index }: { project: ProjectType; index: number }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="group shrink-0 w-[85vw] sm:w-[380px] lg:w-[calc((100%-48px)/3)] flex flex-col rounded-[22px] bg-white dark:bg-[#0a0a0a] border border-black/10 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-[0_12px_32px_rgba(59,130,246,0.08)] hover:border-blue-500/30 transition-all duration-300 snap-start"
    >
      {/* Thumbnail Area */}
      <div className="relative w-full h-[215px] overflow-hidden bg-zinc-100 dark:bg-zinc-900/80 border-b border-black/5 dark:border-white/5 shrink-0">
        {project.badge && (
          <div className="absolute top-3.5 right-3.5 z-20 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-bold tracking-wider text-blue-400 uppercase shadow-md">
            {project.badge}
          </div>
        )}

        {project.thumbnail && !imgError ? (
          <img
            src={project.thumbnail}
            loading="lazy"
            alt={project.title + " preview"}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-blue-500/10 via-transparent to-zinc-500/10 p-6 text-center">
            <div className="w-11 h-11 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
              <FiLayers className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono tracking-wider uppercase text-muted-foreground/70">
              Preview unavailable
            </span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-6 md:p-7 flex flex-col flex-grow gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-bold tracking-tight text-foreground group-hover:text-blue-500 transition-colors line-clamp-1">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Pill Tech Tags */}
        <div className="flex flex-wrap gap-2 mt-auto pt-2">
          {project.techStack.slice(0, 4).map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1 text-[11px] font-medium rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-muted-foreground border border-black/5 dark:border-white/5"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="px-2.5 py-1 text-[11px] font-medium rounded-full text-muted-foreground/70">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Action Links */}
        <div className="flex items-center gap-5 pt-4 mt-1 border-t border-black/5 dark:border-white/10">
          {project.links.github && (
            <a
              href={project.links.github}
              aria-label={"Code for " + project.title}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-blue-500 transition-colors"
            >
              <FiGithub className="w-4 h-4" /> Code
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              aria-label={"Live Demo for " + project.title}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-blue-500 transition-colors"
            >
              <FiExternalLink className="w-4 h-4" /> Live Demo
            </a>
          )}
          {project.links.video && (
            <a
              href={project.links.video}
              aria-label={"Demo Video for " + project.title}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-red-500 transition-colors"
            >
              <FiYoutube className="w-4 h-4" /> Demo Video
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};
