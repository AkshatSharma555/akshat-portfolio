import { useRef, useState, useEffect } from "react";
import { Section } from "../layout/Section";
import { headingLabel } from "../../utils/headingLabel";
import { SectionHeading } from "../ui/SectionHeading";
import { IconButton } from "../ui/Button";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { projectsHeader, projectsData } from "../../constants/projects";
import { ProjectCard } from "../ui/ProjectCard";

export const Projects = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 8);

    const maxScroll = scrollWidth - clientWidth;
    setScrollProgress(maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, []);

  const handleScroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    // Desktop par ek click me next 3 cards slide honge, mobile par 1 card
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const card = el.firstElementChild?.clientWidth ?? el.clientWidth;
    const step = (window.innerWidth >= 1024 ? el.clientWidth : card) + gap;
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "auto",
    });
  };

  return (
    <Section id="projects" contentClassName="flex flex-col gap-7">
        <SectionHeading {...headingLabel(projectsHeader.badge)} title={projectsHeader.title}
          description={projectsHeader.description} divider />

        {/* Single-Row 3-Card Aligned Track */}
        <div
          ref={scrollRef}
          aria-label="Project collection" role="region" tabIndex={0}
          onScroll={updateScrollState}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory motion-safe:scroll-smooth py-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Bottom Premium Controls (Progress Bar + Prev/Next Buttons) */}
        <div className="flex items-center justify-between gap-6 pt-2">
          {/* Progress Track */}
          <div className="flex items-center gap-4 flex-1 max-w-xs">
            <div className="w-full h-[3px] rounded-full bg-border overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-[width] duration-300 ease-out"
                style={{ width: `${Math.max(15, scrollProgress)}%` }}
              />
            </div>
            <span className="text-xs font-mono text-muted-foreground shrink-0">
              {projectsData.length} Projects
            </span>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-3">
            <IconButton variant="secondary"
              onClick={() => handleScroll("left")}
              disabled={!canScrollLeft}
              aria-label="Previous projects"
            >
              <FiChevronLeft className="w-5 h-5" />
            </IconButton>
            <IconButton variant="secondary"
              onClick={() => handleScroll("right")}
              disabled={!canScrollRight}
              aria-label="Next projects"
            >
              <FiChevronRight className="w-5 h-5" />
            </IconButton>
          </div>
        </div>

    </Section>
  );
};
