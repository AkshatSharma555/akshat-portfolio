import { ArrowUpRight } from "lucide-react";

export const HeroButtons = () => (
  <div className="mt-4">
    <a href="#projects" className="btn btn-primary group px-7">
      View Projects
      <ArrowUpRight aria-hidden="true" size={18} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
    </a>
  </div>
);
