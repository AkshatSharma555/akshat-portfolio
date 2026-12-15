import { Section } from "../layout/Section";
import { headingLabel } from "../../utils/headingLabel";
import { SectionHeading } from "../ui/SectionHeading";
import { useStaticMotion, useReveal, useMedia } from "../../hooks/useMotion";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useInView } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { profile } from "../../constants/profile";
import { aboutHeroData } from "../../constants/about";

/* ==========================================
   PHILOSOPHY WORKFLOW (Perfect N-E-S-W Placement)
   Clockwise Cycle: Think -> Build -> Ship -> Improve
========================================== */
const workflowNodes = [
  { id: "think", label: "THINK", top: "0%", left: "50%" },      // North
  { id: "build", label: "BUILD", top: "50%", left: "100%" },    // East
  { id: "ship", label: "SHIP", top: "100%", left: "50%" },      // South
  { id: "improve", label: "IMPROVE", top: "50%", left: "0%" },  // West
];

export const About = () => {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref);
  const still = useStaticMotion();
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const animate = visible && !still;
  const reveal = useReveal();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 30;
    const y = (clientY / innerHeight - 0.5) * 30;
    mouseX.set(x);
    mouseY.set(y);
  };

  const springX = useSpring(mouseX, { stiffness: 80, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 30 });

  return (
    <Section id="about" ref={ref} onMouseMove={animate && fine ? handleMouseMove : undefined}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          {/* --- LEFT COLUMN: TYPOGRAPHY & STATS --- */}
          <div className="flex flex-col gap-8 w-full max-w-xl z-10">
            <SectionHeading {...headingLabel(aboutHeroData.badge)} display
              title={<>
                <span className="block">{aboutHeroData.title.start}</span>
                <span className="block highlight">{aboutHeroData.title.highlight1}</span>
                <span className="block">{aboutHeroData.title.middle}</span>
                <span className="block">{aboutHeroData.title.highlight2}</span>
              </>}
              description={<>
                {aboutHeroData.subtitle.start}
                <strong className="highlight">{aboutHeroData.subtitle.highlight1}</strong>
                {aboutHeroData.subtitle.middle}
                <strong className="highlight">{aboutHeroData.subtitle.highlight2}</strong>
              </>}
            />

            <motion.div {...reveal(1)} className="flex flex-col gap-4"
            >
              <span className="label">
                {aboutHeroData.statsLabel}
              </span>
              
              <div className="flex flex-wrap gap-x-7 gap-y-4">
                {aboutHeroData.stats.map((stat) => (
                  <div key={stat.id} className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <stat.icon aria-hidden="true" className={`w-5 h-5 ${stat.iconColor}`} />
                      <span className="text-2xl md:text-3xl font-bold text-foreground">
                        {stat.value}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 pl-1">
                      <div className="w-1 h-1 rounded-full bg-blue-500/50" />
                      <span className="text-sm font-medium text-muted-foreground">
                        {stat.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...reveal(2)}>
              <a href={profile.work.href} className="btn btn-secondary">{profile.work.label} <ArrowRight aria-hidden="true" size={18} /></a>
            </motion.div>
          </div>

          {/* --- RIGHT COLUMN: THE ENGINEERING OS SYSTEM --- */}
          <div className="w-full py-10 lg:py-16 flex items-center justify-center relative z-10 perspective-[1000px] select-none min-w-0">
            
            <motion.div 
              style={animate && fine ? { x: springX, y: springY } : undefined}
              className="relative w-[min(65%,380px)] aspect-square flex items-center justify-center"
            >
              {/* === STATIC RINGS (Depth) === */}
              <div className="absolute inset-[-15%] rounded-full border border-black/[0.03] dark:border-white/[0.03]" />
              <div className="absolute inset-[15%] rounded-full border border-black/[0.05] dark:border-white/[0.05]" />

              {/* === ROTATING CYCLE ARROWS RING === */}
              <motion.div 
                animate={animate ? { rotate: 360 } : { opacity: 1, transform: "none" }}
                transition={animate ? { duration: 25, repeat: Infinity, ease: "linear" } : { duration: 0 }}
                aria-hidden="true" className="absolute inset-0 rounded-full border border-dashed border-black/20 dark:border-white/20 z-0"
              >
                {/* Arrow Top (Pointing Right) */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-background text-muted-foreground">
                  <ChevronRight className="w-5 h-5" />
                </div>
                {/* Arrow Right (Pointing Down) */}
                <div className="absolute top-1/2 -right-3 -translate-y-1/2 rotate-90 bg-background text-muted-foreground">
                  <ChevronRight className="w-5 h-5" />
                </div>
                {/* Arrow Bottom (Pointing Left) */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 rotate-180 bg-background text-muted-foreground">
                  <ChevronRight className="w-5 h-5" />
                </div>
                {/* Arrow Left (Pointing Up) */}
                <div className="absolute top-1/2 -left-3 -translate-y-1/2 -rotate-90 bg-background text-muted-foreground">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </motion.div>

              {/* === CONNECTION LINES (Energy Flow) === */}
              <div className="absolute top-[10%] bottom-[10%] left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-blue-500/40 dark:via-blue-500/20 to-transparent z-0" />
              <div className="absolute left-[10%] right-[10%] top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-blue-500/40 dark:via-blue-500/20 to-transparent z-0" />

              {/* === DATA PULSES === */}
              <motion.div 
                animate={animate ? { y: ["-120px", "120px"], opacity: [0, 1, 0] } : { opacity: 0, transform: "none" }}
                transition={animate ? { duration: 3, repeat: Infinity, ease: "linear" } : { duration: 0 }}
                className="absolute left-1/2 -translate-x-1/2 w-[2px] h-10 bg-gradient-to-b from-transparent via-blue-500 to-transparent blur-[1px]"
              />
              <motion.div 
                animate={animate ? { x: ["-120px", "120px"], opacity: [0, 1, 0] } : { opacity: 0, transform: "none" }}
                transition={animate ? { duration: 3, repeat: Infinity, ease: "linear", delay: 1.5 } : { duration: 0 }}
                className="absolute top-1/2 -translate-y-1/2 h-[2px] w-10 bg-gradient-to-r from-transparent via-blue-500 to-transparent blur-[1px]"
              />

              {/* === THE CORE (AS LOGO) === */}
              <div className="relative z-20 flex items-center justify-center">
                {/* Breathing Core Glow */}
                <motion.div 
                  animate={animate ? { scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] } : { opacity: 1, transform: "none" }}
                  transition={animate ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
                  className="absolute w-32 h-32 bg-blue-500/30 rounded-full blur-[25px] pointer-events-none"
                />
                
                <div className="relative w-24 h-24 md:w-28 md:h-28 floating-panel flex items-center justify-center motion-safe:transition-transform motion-safe:hover:scale-105 duration-500 cursor-default">
                  <div className="absolute inset-0 rounded-2xl md:rounded-3xl border border-black/5 dark:border-white/5" />
                  <img 
                    src="/logo.svg" 
                    alt="Akshat Logo" 
                    className="w-10 h-10 md:w-12 md:h-12 relative z-10 object-contain"
                  />
                </div>
              </div>

              {/* === THE OS NODES (THINK, BUILD, SHIP, IMPROVE) === */}
              {workflowNodes.map((node) => (
                <div 
                  key={node.id}
                  className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
                  style={{ top: node.top, left: node.left }}
                >
                  <motion.div 
                    whileHover={animate && fine ? { scale: 1.05 } : undefined}
                    className="group flex flex-col items-center justify-center cursor-default"
                  >
                    {/* Glowing Connection Dot */}
                    <div className="w-1.5 h-1.5 mb-1.5 rounded-full bg-blue-500/30 group-hover:bg-blue-500 group-hover:shadow-[0_0_10px_rgba(59,130,246,0.8)] transition-all duration-300 opacity-0 group-hover:opacity-100 hidden md:block" />
                    
                    <div className="relative px-3 md:px-5 py-2 rounded-full bg-background border border-border shadow-sm">
                      <span className="text-xs font-bold tracking-widest text-foreground">
                        {node.label}
                      </span>
                    </div>
                  </motion.div>
                </div>
              ))}

            </motion.div>
          </div>
        </div>
    </Section>
  );
};
