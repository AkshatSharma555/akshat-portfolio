import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projectsHeader, projectsData } from "../../constants/projects";
import { useStaticMotion } from "../../hooks/useMotion";
import { headingLabel } from "../../utils/headingLabel";
import { Section } from "../layout/Section";
import { IconButton } from "../ui/Button";
import { ProjectCard } from "../ui/ProjectCard";
import { SectionHeading } from "../ui/SectionHeading";
import "./projects.css";

// Keep the card elements stable while scroll position updates the controls.
const cards = projectsData.map(project => <ProjectCard project={project} key={project.id} />);

export const Projects = () => {
  const track = useRef<HTMLDivElement>(null);
  const still = useStaticMotion();
  const [position, setPosition] = useState({ start: true, end: false, progress: 0 });

  const measure = useCallback(() => {
    const row = track.current;
    if (!row) return;
    const max = row.scrollWidth - row.clientWidth;
    const left = Math.max(0, Math.min(max, row.scrollLeft));
    const start = left <= 1;
    const end = max - left <= 1;
    const progress = max > 0 ? Math.round(left / max * 100) : 0;
    setPosition(prev => prev.start === start && prev.end === end && prev.progress === progress
      ? prev : { start, end, progress });
  }, []);

  useEffect(() => {
    const row = track.current!;
    measure();
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    observer?.observe(row);
    if (row.firstElementChild) observer?.observe(row.firstElementChild);
    row.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      row.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  function slide(direction: number) {
    const row = track.current!;
    const [first, second] = row.children;
    if (!second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    if (step <= 0) return;
    const target = Math.round(row.scrollLeft / step) + direction;
    row.scrollTo({
      left: Math.max(0, Math.min(target * step, row.scrollWidth - row.clientWidth)),
      behavior: still ? "instant" : "smooth",
    });
    if (still) measure();
  }

  return (
    <Section id="projects" contentClassName="project-section">
      <div className="project-head">
        <SectionHeading {...headingLabel(projectsHeader.badge)} title={projectsHeader.title}
          description={projectsHeader.description} />
        <div className="flex gap-2">
          <IconButton variant="secondary" aria-label="Previous projects" aria-controls="project-track"
            disabled={position.start} onClick={() => slide(-1)}><ChevronLeft aria-hidden="true" size={20} /></IconButton>
          <IconButton variant="secondary" aria-label="Next projects" aria-controls="project-track"
            disabled={position.end} onClick={() => slide(1)}><ChevronRight aria-hidden="true" size={20} /></IconButton>
        </div>
      </div>
      <div ref={track} id="project-track" className="project-track" role="region" tabIndex={0}
        aria-label="Project collection" aria-roledescription="carousel"
        onKeyDown={event => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            slide(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        {cards}
      </div>
      <div className="project-foot">
        <div role="progressbar" aria-label="Project scroll position" aria-valuenow={position.progress}
          className="project-progress">
          <span style={{ transform: "translateX(" + position.progress + "%)" }} />
        </div>
        <a className="btn btn-secondary" id="all-projects" href="/projects">View All Projects <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </Section>
  );
};
