import { createContext, useContext, useSyncExternalStore, useMemo } from "react";
import type { MotionProps } from "framer-motion";

export const MotionPaused = createContext(false);

export function useMedia(query: string) {
  const store = useMemo(() => {
    const media = window.matchMedia(query);
    return {
      subscribe(callback: () => void) {
        media.addEventListener("change", callback);
        return () => media.removeEventListener("change", callback);
      },
      matches: () => media.matches,
    };
  }, [query]);
  return useSyncExternalStore(store.subscribe, store.matches);
}

export function useStaticMotion() {
  const paused = useContext(MotionPaused);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  return paused || reduced;
}

export function useReveal() {
  const still = useStaticMotion();
  return (index = 0): MotionProps => still
    ? { initial: false, animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.46, delay: Math.min(index, 4) * 0.055, ease: [0.22, 1, 0.36, 1] },
      };
}
