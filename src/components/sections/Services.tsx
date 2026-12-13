import { motion } from "framer-motion";
import MagicBento from "../react-bits/MagicBento";
import { servicesHeader, servicesData } from "../../constants/services";

export const Services = () => {
  return (
    <section id="services" tabIndex={-1}
      className="relative w-full pt-10 pb-24 md:pt-16 md:pb-32 px-6 md:px-16 lg:px-24 flex justify-center z-10 overflow-hidden">
      <div className="w-full max-w-[1400px] flex flex-col gap-10 md:gap-14">
        
        {/* ==========================================
            CLEAN STACKED HEADER (Apple / Vercel Vibe)
        ========================================== */}
        <div className="flex flex-col gap-5 max-w-3xl">
          
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex items-center gap-3"
          >
            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
            <span className="text-sm font-bold tracking-widest uppercase text-muted-foreground">
              {servicesHeader.badge}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-[clamp(36px,4vw,52px)] leading-[1.1] font-bold tracking-tight text-foreground"
          >
            {servicesHeader.title}
          </motion.h2>

          {/* Description (Now directly below the title, with controlled width) */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-[17px] md:text-[19px] leading-relaxed text-muted-foreground/80 mt-2"
          >
            {servicesHeader.description}
          </motion.p>
          
        </div>

        {/* ==========================================
            SEPARATOR LINE
        ========================================== */}
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="w-full h-[1px] bg-black/10 dark:bg-white/10 origin-left"
        />

        {/* ==========================================
            MAGIC BENTO GRID
        ========================================== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full mt-2"
        >
          <MagicBento 
            cards={servicesData}
            glowColor="59, 130, 246"
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            particleCount={15}
          />
        </motion.div>

      </div>
    </section>
  );
};
