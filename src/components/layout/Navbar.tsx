import { useEffect, useRef, useState } from "react";
import { useStaticMotion } from "../../hooks/useMotion";
import { profile } from "../../constants/profile";
import { IconButton } from "../ui/Button";
import { Sun, Moon, Menu, X, Pause, Play } from "lucide-react";
import { motion } from "framer-motion";
import PillNav from "../react-bits/PillNav";
import { navLinks } from "../../config/nav";
import { useTheme } from "../../hooks/useTheme";

const returnLinks = navLinks.map(link => ({ ...link, href: '/' + link.href }));

function useActiveSection(home: boolean) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!home) return;
    const targets = navLinks.map(({ href }) => document.getElementById(href.slice(1)));
    const update = () => {
      const index = targets.findLastIndex(node => node && node.getBoundingClientRect().top <= 120);
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? navLinks[navLinks.length - 1].href : navLinks[index]?.href ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);
  return home ? active : "/#projects";
}

export const Navbar = ({ home = true, onToggleMotion }: { home?: boolean; onToggleMotion?: () => void }) => {
  const still = useStaticMotion();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const active = useActiveSection(home);
  const links = home ? navLinks : returnLinks;

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <header
      className="landing-header fixed inset-x-0 layer-nav flex justify-center pointer-events-none"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <nav aria-label="Main" className="landing-nav nav-glass pointer-events-auto">
        <a href={home ? "#home" : "/#home"} onClick={() => setOpen(false)} className="wordmark">
          {profile.name.split(" ")[0].toUpperCase()}<span>.</span>
        </a>
        <div className="hidden lg:flex items-center">
          <PillNav items={links} activeHref={active} />
        </div>
        <div className="nav-tools">
          {onToggleMotion && (
            <IconButton aria-label={still ? "Resume animations" : "Pause animations"}
              title={still ? "Resume animations" : "Pause animations"} onClick={onToggleMotion}>
              {still ? <Play size={17} /> : <Pause size={17} />}
            </IconButton>
          )}
          <IconButton onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </IconButton>
          <IconButton
            ref={toggle}
            className="lg:hidden"
            aria-label="Navigation menu"
            aria-controls="mobile-links"
            aria-expanded={open}
            onClick={() => setOpen(value => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </IconButton>
        </div>
        <div id="mobile-links" hidden={!open} className="absolute top-20 inset-x-3 lg:hidden max-h-[calc(100svh-7rem)] overflow-auto">
          {open && (
            <motion.ul
              initial={still ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="floating-panel text-foreground p-4"
            >
              {links.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={active === link.href ? "location" : undefined}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 font-medium hover:bg-muted aria-[current]:font-bold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </div>
      </nav>
    </header>
  );
};
