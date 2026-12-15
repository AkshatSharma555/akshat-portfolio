import { Activity, Cloud, Database, Server, UserRoundCheck } from "lucide-react";

// The illustration describes the intended flow. It never displays simulated telemetry.
export function AtlasArchitecture() {
  return (
    <figure className="atlas-plan" aria-label="Proposed incident analysis workflow">
      <figcaption>Conceptual architecture</figcaption>
      <svg viewBox="0 0 540 260" role="img" aria-label="Service logs and metrics flow into incident analysis. An engineer reviews the recommendation.">
        <defs>
          <linearGradient id="atlas-plane" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--action-hover)" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="var(--accent)" strokeWidth="1.5">
          <ellipse cx="270" cy="177" rx="122" ry="56" opacity=".4" strokeDasharray="4 5" />
          <ellipse cx="270" cy="177" rx="98" ry="43" opacity=".6" />
          <path d="M65 49 H117 Q129 49 136 60 L170 119 Q177 130 190 130 H210 M65 130 H210 M65 211 H117 Q129 211 136 200 L170 141 Q177 130 190 130" />
          <path d="M342 130 H471 M400 123 L407 130 400 137" />
        </g>
        {[Cloud, Server, Database].map((Icon, index) => (
          <g key={index} transform={"translate(65 " + (49 + index * 81) + ")"}>
            <rect x="-26" y="-26" width="52" height="52" rx="14" className="atlas-node" />
            <Icon x="-14" y="-14" size={28} strokeWidth={1.6} />
          </g>
        ))}
        <g transform="translate(471 130)">
          <circle r="45" fill="none" stroke="currentColor" opacity=".3" strokeDasharray="3 5" />
          <circle r="36" className="atlas-node" />
          <UserRoundCheck x="-17" y="-17" size={34} strokeWidth={1.7} />
        </g>
        <g className="atlas-core" strokeLinejoin="round">
          {[164, 133, 102].map((y, index) => (
            <g key={y} transform={"translate(270 " + y + ")"} stroke="var(--accent)" strokeWidth="1.6">
              <path d="M-84 0 V12 L0 55 84 12 V0" fill="var(--accent-subtle)" />
              <path d="M0 -43 84 0 0 43 -84 0Z" fill={index === 2 ? "url(#atlas-plane)" : "var(--surface)"} />
              <path d="M0 43 V55" />
            </g>
          ))}
          <Activity x="243" y="75" size={54} strokeWidth={1.7} color="var(--on-action)" />
        </g>
        {[130, 379, 426].map(x => <circle key={x} cx={x} cy="130" r="4" fill="currentColor" />)}
      </svg>
      <div aria-hidden="true" className="atlas-steps">
        <span>Telemetry</span><span>Analysis</span><span>Human review</span>
      </div>
    </figure>
  );
}
