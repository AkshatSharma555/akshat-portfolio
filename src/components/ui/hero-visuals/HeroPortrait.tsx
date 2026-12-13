import { Ambient } from "./Ambient";

export const HeroPortrait = () => {
  return (
    <Ambient
      animate={{ y: [-5, 5, -5] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-full max-w-[600px] md:max-w-[600px] lg:max-w-[490px] h-[100%] flex justify-center items-end z-40 pointer-events-none"
    >
      <img
        src="/images/hero-portrait.png"
        alt="Akshat Sharma"
        className="relative z-10 w-full h-full object-contain object-bottom"
        style={{
          maskImage: "linear-gradient(to bottom, black 85%, transparent)",
          filter: `drop-shadow(10px 10px 20px rgba(0, 0, 0, 0.25))`,
        }}
        draggable="false"
      />
    </Ambient>
  );
};
