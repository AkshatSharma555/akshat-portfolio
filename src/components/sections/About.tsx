import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronRight, GraduationCap, ScanLine } from "lucide-react";
import { about, academic } from "../../constants/about";
import { useMedia, useReveal, useStaticMotion } from "../../hooks/useMotion";
import { headingLabel } from "../../utils/headingLabel";
import { Section } from "../layout/Section";
import { SectionHeading } from "../ui/SectionHeading";
import "./about.css";

function AcademicSnapshot() {
  return (
    <div className="academic surface-card">
      <div>
        <p className="label flex items-center gap-2">
          <GraduationCap size={19} aria-hidden="true" />{academic.duration}
        </p>
        <h3 className="mt-3 font-semibold">{academic.degree} · {academic.branch}</h3>
        <p className="support mt-1">{academic.institution}</p>
        <p className="meta">{academic.location}</p>
      </div>
      <dl>
        <dt className="label">CGPA</dt>
        <dd className="type-card">{academic.cgpa}</dd>
      </dl>
    </div>
  );
}

function Philosophy() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref);
  const still = useStaticMotion();
  const fine = useMedia("(hover: hover) and (pointer: fine)");

  return (
    <figure ref={ref} className="philosophy">
      <div className="cycle">
        <div aria-hidden="true" className={visible && fine && !still ? "cycle-track running" : "cycle-track"}>
          {about.stages.map(stage => <ChevronRight key={stage} size={16} />)}
        </div>
        <div className="cycle-core floating-panel">
          <img src={import.meta.env.BASE_URL + "logo.svg"} alt="" width={44} height={44} />
        </div>
        <ol aria-label="Engineering cycle">
          {about.stages.map(stage => <li key={stage}>{stage}</li>)}
        </ol>
      </div>
      <figcaption>
        <h3 className="label">Engineering philosophy</h3>
        <p className="support mt-2">{about.philosophy}</p>
      </figcaption>
    </figure>
  );
}

export const About = () => {
  const reveal = useReveal();
  return (
    <Section id="about" contentClassName="about-layout">
      <div className="journey">
        <SectionHeading {...headingLabel(about.badge)}
          title={<>{about.title}{" "}<span className="highlight block">{about.emphasis}</span></>}
          description={about.description} />
        <motion.div {...reveal(1)} className="journey-copy">
          {about.journey.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </motion.div>
        <AcademicSnapshot />
      </div>
      <aside className="focus-block" aria-labelledby="current-focus">
        <h3 id="current-focus" className="label flex items-center gap-2">
          <ScanLine size={16} aria-hidden="true" />Current focus
        </h3>
        <ul>{about.focus.map(item => <li key={item}>{item}</li>)}</ul>
      </aside>
      <Philosophy />
    </Section>
  );
};
