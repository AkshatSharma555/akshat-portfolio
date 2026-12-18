import { PagePosition, usePage } from "./hooks/usePage";
import { lazy, Suspense, useState } from "react";
import { MotionPaused, useMedia } from "./hooks/useMotion";
import { Navbar } from "./components/layout/Navbar";
import DotGrid from "./components/react-bits/DotGrid";
import { Hero } from "./components/sections/Hero";
import { TechStackMarquee } from "./components/ui/TechStackMarquee";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Services } from "./components/sections/Services";
import { Experience } from "./components/sections/Experience";
import { Projects } from "./components/sections/Projects";
import { useTheme } from "./hooks/useTheme";


const ProjectPages = lazy(() => import("./components/projects/ProjectPages"));

const App = () => {
  const { page, navigate } = usePage();
  const { theme } = useTheme();

  const [paused, setPaused] = useState(false);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  return (
    <MotionPaused.Provider value={paused}>
      <div onClick={navigate} data-paused={paused} className="relative min-h-screen w-full bg-background text-foreground">
        <a className="skip btn btn-primary" href="#main">Skip to content</a>
        {theme === "dark" && !reduced && !paused && fine && (
          <div aria-hidden="true" className="fixed inset-0 layer-art overflow-hidden pointer-events-none">
            <DotGrid
              dotSize={2}
              gap={15}
              baseColor="#27272a"
              activeColor="#3b82f6"
              proximity={120}
              shockRadius={250}
              shockStrength={3}
            />
          </div>
        )}

        <Navbar home={page.path === "/"} onToggleMotion={reduced ? undefined : () => setPaused(value => !value)} />

        <main id="main" tabIndex={-1} className="relative layer-page w-full flex flex-col items-center">
          <Suspense fallback={<p role="status" className="pt-36">Loading projects…</p>}>
            {page.path === "/" ? (
              <>
                <Hero />
                <TechStackMarquee />
                <About />
                <Skills />
                <Services />
                <Projects />
                <Experience />
              </>
            ) : <ProjectPages path={page.path} key={page.path} />}
            <PagePosition page={page} />
          </Suspense>
        </main>
      </div>
    </MotionPaused.Provider>
  );
};

export default App;
