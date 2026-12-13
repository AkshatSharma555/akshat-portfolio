import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Section } from "../layout/Section";
import { Badge } from "../ui/Badge";
import ShinyText from "../react-bits/ShinyText";
import VariableProximity from "../react-bits/VariableProximity";
import { HeroButtons } from "../ui/HeroButtons";
import { AvailabilityBadge } from "../ui/AvailabilityBadge";
import { HeroVisual } from "../ui/hero-visuals/HeroVisual";
import { MotionPaused, useMedia, useReveal, useStaticMotion } from "../../hooks/useMotion";

const introduction = "Building scalable digital products for modern businesses.";

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { initial: true });
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const still = useStaticMotion();
  const reveal = useReveal();
  const active = visible && !still;

  return (
    <Section id="home" ref={ref} className="min-h-svh md:min-h-[min(100svh,85vw)] flex items-center pt-28 pb-10 overflow-clip"
      contentClassName="grid md:grid-cols-2 items-center gap-8 lg:gap-0">
      <motion.div ref={containerRef} {...reveal()} className="relative min-w-0 flex flex-col gap-4 md:gap-5 z-30">
        <Badge active={active} />
        <h1 className="type-hero uppercase" aria-label="Akshat Sharma">
          {["AKSHAT", "SHARMA"].map((name, index) => (
            <span className="block" key={name}>
              {active ? <ShinyText text={name} speed={4} delay={index} /> : name}
            </span>
          ))}
        </h1>
        <div className="type-subhead max-w-[32rem]">
          {active && fine ? (
            <VariableProximity label={introduction} fromFontVariationSettings="'wght' 400"
              toFontVariationSettings="'wght' 900" containerRef={containerRef} radius={80} falloff="gaussian" />
          ) : introduction}
        </div>
        <HeroButtons />
        <AvailabilityBadge />
      </motion.div>
      <motion.div {...reveal(2)} className="relative min-w-0 h-[50svh] md:h-[min(72svh,56vw)] lg:h-[min(80svh,52vw)] flex items-center justify-center z-20">
        <MotionPaused.Provider value={!active}>
          <HeroVisual />
        </MotionPaused.Provider>
      </motion.div>
    </Section>
  );
};
