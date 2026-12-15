import { Blocks, Bot, CloudUpload, PanelsTopLeft, ServerCog, Workflow } from "lucide-react";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { Section } from "../layout/Section";
import { headingLabel } from "../../utils/headingLabel";
import { SectionHeading } from "../ui/SectionHeading";
import MagicBento from "../react-bits/MagicBento";
import { servicesHeader, servicesData } from "../../constants/services";
import { useMedia, useStaticMotion } from "../../hooks/useMotion";

const icons = {
  product: PanelsTopLeft, api: ServerCog, ai: Bot,
  automation: Workflow, deployment: CloudUpload, architecture: Blocks,
};

const cards = servicesData.map(service => {
  const Icon = icons[service.id];
  return { ...service, icon: <Icon aria-hidden="true" size={23} strokeWidth={1.75} /> };
});

export const Services = () => {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref);
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const still = useStaticMotion();

  return (
    <Section id="services" ref={ref} contentClassName="grid gap-8">
      <SectionHeading {...headingLabel(servicesHeader.badge)} title={servicesHeader.title}
        description={servicesHeader.description} divider />
      <MagicBento cards={cards} glowColor="59, 130, 246" particleCount={8}
        disableAnimations={still || !visible || !fine} />
    </Section>
  );
};
