import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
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
    const step = window.innerWidth >= 1024 ? el.clientWidth + 24 : 340;
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "auto",
    });
  };

  return (
    <section
      id="projects" tabIndex={-1}
      className="relative w-full py-20 md:py-28 px-6 md:px-16 lg:px-24 flex justify-center z-10 overflow-hidden"
    >
      <div className="w-full max-w-[1400px] flex flex-col gap-10 md:gap-12">
        
        {/* Header */}
        <div className="flex flex-col gap-5 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex items-center gap-3"
          >
            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
            <span className="text-sm font-bold tracking-widest uppercase text-muted-foreground">
              {projectsHeader.badge}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-[clamp(34px,4vw,52px)] leading-[1.1] font-bold tracking-tight text-foreground"
          >
            {projectsHeader.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-[16px] md:text-[18px] leading-relaxed text-muted-foreground/80"
          >
            {projectsHeader.description}
          </motion.p>
        </div>

        {/* Single-Row 3-Card Aligned Track */}
        <div
          ref={scrollRef}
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
            <div className="w-full h-[3px] rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${Math.max(15, scrollProgress)}%` }}
              />
            </div>
            <span className="text-xs font-mono text-muted-foreground shrink-0">
              {projectsData.length} Projects
            </span>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleScroll("left")}
              disabled={!canScrollLeft}
              aria-label="Previous projects"
              className="w-11 h-11 rounded-full flex items-center justify-center border border-black/10 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] backdrop-blur-md text-foreground hover:border-blue-500/50 hover:text-blue-500 disabled:opacity-30 disabled:pointer-events-none active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleScroll("right")}
              disabled={!canScrollRight}
              aria-label="Next projects"
              className="w-11 h-11 rounded-full flex items-center justify-center border border-black/10 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] backdrop-blur-md text-foreground hover:border-blue-500/50 hover:text-blue-500 disabled:opacity-30 disabled:pointer-events-none active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
