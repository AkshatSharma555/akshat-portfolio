import { profile } from "../../../constants/profile";

export const HeroPortrait = () => (
  <img className="landing-portrait" src={profile.portrait} alt={profile.name}
    width={443} height={563} fetchPriority="high" draggable={false} />
);
