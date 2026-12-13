import { useEffect, useRef, useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import PillNav from "../react-bits/PillNav";
import { navLinks } from "../../config/nav";
import { useTheme } from "../../hooks/useTheme";

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const targets = navLinks.map(({ href }) => document.getElementById(href.slice(1)));
    const update = () => {
      const index = targets.findLastIndex(node => node && node.getBoundingClientRect().top <= 120);
      setActive(navLinks[index]?.href ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const active = useActiveSection();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <header
      className="fixed top-6 inset-x-0 z-50 flex justify-center px-4 md:px-8 pointer-events-none"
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
      <nav aria-label="Main" className="pointer-events-auto flex items-center justify-between px-8 py-3.5 w-full max-w-6xl rounded-full bg-[#f5f5f7]/90 dark:bg-[#09090b]/90 backdrop-blur-lg border border-border shadow-sm transition-colors duration-300">
        <a href="#home" onClick={() => setOpen(false)} className="font-extrabold tracking-tighter text-xl text-foreground">
          AKSHAT.
        </a>
        <div className="hidden lg:flex items-center">
          <PillNav items={navLinks} activeHref={active} />
        </div>
        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2.5 rounded-full hover:bg-muted text-foreground" aria-label="Toggle Theme">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            ref={toggle}
            className="lg:hidden p-2 text-foreground"
            aria-label="Navigation menu"
            aria-controls="mobile-links"
            aria-expanded={open}
            onClick={() => setOpen(value => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <div id="mobile-links" hidden={!open} className="absolute top-20 left-4 right-4 lg:hidden">
          {open && (
            <motion.ul
              initial={window.matchMedia("(prefers-reduced-motion: reduce)").matches ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-border bg-background text-foreground shadow-xl p-4"
            >
              {navLinks.map(link => (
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
