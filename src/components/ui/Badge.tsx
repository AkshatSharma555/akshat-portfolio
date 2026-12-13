import TextType from "../react-bits/TextType";

export const Badge = ({ active }: { active: boolean }) => {
  const badgeTexts = [
    "SOFTWARE ENGINEER",
    "FULL STACK DEVELOPER",
    "JAVA BACKEND DEVELOPER",
    "MERN STACK DEVELOPER",
    "DIGITAL PRODUCT BUILDER",
    "PROBLEM SOLVER",
    "BUILDING SCALABLE SYSTEMS"
  ];

  return (
    <div className="badge min-h-8">
      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent" />
      <span className="sr-only">{badgeTexts.join(", ")}</span>
      <span aria-hidden="true">
        {active ? (
          <TextType as="span" text={badgeTexts} typingSpeed={60} deletingSpeed={30}
            pauseDuration={2500} cursorCharacter="|" />
        ) : badgeTexts[0]}
      </span>
    </div>
  );
};
