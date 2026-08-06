import { motion } from "framer-motion";
import { projectsHeader, projectsData } from "../../constants/projects";
import { ProjectCard } from "../ui/ProjectCard";

export const Projects = () => {
  return (
    <section className="relative w-full py-20 md:py-28 flex flex-col z-10 overflow-hidden bg-muted/10 dark:bg-transparent">
      
      {/* ==========================================
          SECTION HEADER (Stays Fixed on Left)
      ========================================== */}
      <div className="w-full px-6 md:px-16 lg:px-24 mb-10 max-w-[1400px] mx-auto flex flex-col gap-5">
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

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-[clamp(32px,4vw,48px)] leading-[1.1] font-bold tracking-tight text-foreground"
          >
            {projectsHeader.title}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-[15px] md:text-[16px] text-muted-foreground max-w-md md:text-right"
          >
            Swipe to explore my top {projectsData.length} technical implementations & products →
          </motion.p>
        </div>
      </div>

      {/* ==========================================
          HORIZONTAL SWIPE GRID (The Magic)
      ========================================== */}
      <div 
        className="w-full overflow-x-auto snap-x snap-mandatory scroll-smooth pb-12 pt-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        <div 
          className="grid grid-rows-1 md:grid-rows-2 grid-flow-col gap-6 px-6 md:px-16 lg:px-24 w-max mx-auto md:mx-0"
        >
          {projectsData.map((project, index) => (
            <div key={project.id} className="h-full">
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};