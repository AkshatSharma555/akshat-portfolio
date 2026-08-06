import React from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiYoutube } from "react-icons/fi";
import type { ProjectType } from "../../constants/projects";

export const ProjectCard = ({ project, index }: { project: ProjectType; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      // Fixed width for horizontal scrolling, snap alignment
      className="relative group w-[85vw] sm:w-[350px] md:w-[380px] h-full min-h-[400px] flex flex-col rounded-[20px] bg-white dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 snap-center md:snap-start"
    >
      {/* Thumbnail Section (Compact Height) */}
      <div className="relative w-full h-[180px] overflow-hidden bg-muted/20 shrink-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {project.badge && (
          <div className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-blue-500/90 backdrop-blur-md text-[10px] font-bold tracking-wider text-white uppercase shadow-md">
            {project.badge}
          </div>
        )}

        <img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
      </div>

      {/* Content Section */}
      <div className="p-5 md:p-6 flex flex-col flex-grow gap-4 relative z-20 bg-white dark:bg-[#0a0a0a]">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-xl font-bold tracking-tight text-foreground line-clamp-1">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Chips (Smaller) */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.techStack.slice(0, 4).map((tech, i) => ( // Show max 4 to keep it clean
            <span 
              key={i} 
              className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-muted text-muted-foreground dark:bg-white/5 border border-black/5 dark:border-white/5"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="px-2 py-0.5 text-[11px] font-medium rounded-md text-muted-foreground">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Action Buttons Row */}
        <div className="flex items-center gap-4 mt-2 pt-4 border-t border-black/5 dark:border-white/10">
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs font-semibold text-blue-500 hover:text-blue-600 transition-colors">
              <FiExternalLink className="w-3.5 h-3.5" /> Live
            </a>
          )}
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-blue-500 transition-colors">
              <FiGithub className="w-3.5 h-3.5" /> Code
            </a>
          )}
          {project.links.video && (
            <a href={project.links.video} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-red-500 transition-colors">
              <FiYoutube className="w-3.5 h-3.5" /> Video
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};