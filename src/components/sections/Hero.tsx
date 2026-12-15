import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub, SiLeetcode } from "react-icons/si";
import { heroMetrics, profile } from "../../constants/profile";
import { Section } from "../layout/Section";
import ShinyText from "../react-bits/ShinyText";
import { HeroButtons } from "../ui/HeroButtons";
import { AvailabilityBadge } from "../ui/AvailabilityBadge";
import { HeroVisual } from "../ui/hero-visuals/HeroVisual";
import { MotionPaused, useMedia, useReveal, useStaticMotion } from "../../hooks/useMotion";
import "./landing.css";

const icons = { GitHub: SiGithub, LinkedIn: FaLinkedinIn, LeetCode: SiLeetcode, Email: Mail };

function ProfileLinks() {
  return (
    <div className="hero-links">
      {profile.socials.map(({ label, href }) => {
        const Icon = icons[label];
        return (
          <a key={label} href={href} aria-label={label} title={label}
            {...(href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <Icon size={19} aria-hidden="true" />
          </a>
        );
      })}
      {profile.location && <span><MapPin size={15} aria-hidden="true" />{profile.location}</span>}
    </div>
  );
}

export const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { initial: true });
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const still = useStaticMotion();
  const reveal = useReveal();
  const active = visible && !still && fine;
  const [first, ...rest] = profile.name.toUpperCase().split(" ");
  const surname = rest.join(" ");

  return (
    <Section id="home" ref={ref} className="landing" contentClassName="landing-grid">
      <motion.div className="hero-copy" {...reveal()}>
        <AvailabilityBadge text={profile.availability} />
        <h1 className="type-hero" aria-label={profile.name}>
          {first}{" "}
          <span className="surname">
            {active ? <ShinyText text={surname} speed={3} delay={6} /> : surname}
            <span className="brand-stop" aria-hidden="true">.</span>
          </span>
        </h1>
        <p className="type-subhead profession">{profile.headline}</p>
        <p className="description intro">{profile.introduction}</p>
        <HeroButtons />
        <ProfileLinks />
        <dl className="hero-metrics">
          {Object.values(heroMetrics).map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </motion.div>
      <motion.div className="portrait-stage" {...reveal(2)}>
        <MotionPaused.Provider value={!active}>
          <HeroVisual />
        </MotionPaused.Provider>
      </motion.div>
    </Section>
  );
};
