import { Navbar } from "./components/layout/Navbar";
import DotGrid from "./components/react-bits/DotGrid";
import { Hero } from "./components/sections/Hero";
import { TechStackMarquee } from "./components/ui/TechStackMarquee";
import { About } from "./components/sections/About";
import { Services } from "./components/sections/Services";
import { Projects } from "./components/sections/Projects";
import { useTheme } from "./hooks/useTheme";


const App = () => {
  const { theme } = useTheme();

  return (
    <div className="relative min-h-screen w-full bg-background text-foreground transition-colors duration-300">
      {theme === "dark" && (
        <div className="fixed top-0 left-0 w-screen h-screen z-0 overflow-hidden pointer-events-none">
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

      <Navbar />

      <main className="relative z-10 w-full flex flex-col items-center">
        <Hero />
        <TechStackMarquee />
        <About />
        <Services />
        <Projects />
      </main>
    </div>
  );
};

export default App;