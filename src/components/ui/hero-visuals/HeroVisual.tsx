import { CodeXml } from "lucide-react";
import { Ambient } from "./Ambient";
import { HeroPortrait } from "./HeroPortrait";

export function HeroVisual() {
  return (
    <>
      <div className="orbit-field" aria-hidden="true">
        <span className="orbit outer" />
        <span className="orbit inner" />
        <Ambient className="orbit trace" animate={{ rotate: 360 }}
          transition={{ duration: 64, ease: "linear", repeat: Infinity }}>
          <i />
        </Ambient>
        <div className="orbit-code"><CodeXml size="52%" strokeWidth={1.7} /></div>
        <span className="orb orb-west" />
        <span className="orb orb-east" />
      </div>
      <HeroPortrait />
    </>
  );
}
