import { lazy, Suspense, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Award, CalendarDays, Check, ChevronRight, FileCheck2, MapPin } from "lucide-react";
import { experienceHeader, internships, type Credential, type Internship } from "../../constants/experience";
import { Section } from "../layout/Section";
import { Button } from "../ui/Button";
import { SectionHeading } from "../ui/SectionHeading";
import "./experience.css";

const CredentialViewer = lazy(() => import("../ui/CredentialViewer"));

export function InternshipDetails({ entry }: { entry: Internship }) {
  const [credential, setCredential] = useState<Credential>();
  const { organization, organizationUrl, role, recognition } = entry;

  return (
    <div className="intern-detail">
      <div className="intern-organization">
        {organizationUrl ? (
          <a href={organizationUrl} target="_blank" rel="noopener noreferrer">
            {organization} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ) : <span>{organization}</span>}
        <span className="intern-status"><Check size={14} aria-hidden="true" />{entry.status}</span>
      </div>
      <h3 className="type-card">{role}</h3>
      <p className="intern-context">{entry.responsibility ?? entry.project}</p>
      <div className="intern-meta meta">
        <span><CalendarDays size={15} aria-hidden="true" />{entry.dates}</span>
        {entry.duration && <span>{entry.duration}</span>}
        <span><MapPin size={15} aria-hidden="true" />{entry.location}</span>
      </div>
      <p className="intern-summary">{entry.summary}</p>
      <ul className="intern-work" aria-label="Engineering contributions">
        {entry.contributions.map(item => <li key={item}>{item}</li>)}
      </ul>
      <ul className="intern-tools" aria-label="Selected technologies">
        {entry.technologies.map(tool => <li key={tool} className="tech-badge">{tool}</li>)}
      </ul>
      {recognition && <p className="intern-award"><Award size={18} aria-hidden="true" />{recognition}</p>}
      {entry.credentials.length > 0 && (
        <div className="intern-actions">
          {entry.credentials.map(item => {
            const certificate = item.kind === "Certificate";
            const Icon = certificate ? FileCheck2 : Award;
            return (
              <Button variant={certificate ? "primary" : "secondary"} key={item.kind}
                aria-haspopup="dialog" onClick={event => {
                  event.currentTarget.focus({ preventScroll: true });
                  setCredential(item);
                }}>
                <Icon size={17} aria-hidden="true" />View {item.kind}
              </Button>
            );
          })}
        </div>
      )}
      {credential && (
        <Suspense fallback={<p role="status">Opening credential…</p>}>
          <CredentialViewer credential={credential} organization={organization} onDismiss={() => setCredential(undefined)} />
        </Suspense>
      )}
    </div>
  );
}

export function Experience() {
  const [selected, setSelected] = useState(0);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = internships.length;
    const destinations: Record<string, number> = {
      ArrowUp: (index + count - 1) % count,
      ArrowDown: (index + 1) % count,
      Home: 0,
      End: count - 1,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    document.getElementById("tab-" + internships[next].id)?.focus();
  }

  return (
    <Section id="experience">
      <SectionHeading {...experienceHeader} />
      <div className="intern-layout">
        <div className="intern-tabs" role="tablist" aria-label="Internships" aria-orientation="vertical">
          {internships.map((entry, index) => (
            <button key={entry.id} role="tab" id={"tab-" + entry.id} type="button"
              aria-controls={"panel-" + entry.id} aria-selected={selected === index}
              tabIndex={selected === index ? 0 : -1}
              onClick={() => setSelected(index)} onKeyDown={event => navigate(event, index)}>
              <span className="intern-mark" aria-hidden="true">{entry.initials}</span>
              <span className="intern-label">
                <strong>{entry.organization}</strong>
                <span>{entry.role}</span>
                <span>{entry.dates}</span>
              </span>
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          ))}
        </div>
        {internships.map((entry, index) => (
          <div key={entry.id} id={"panel-" + entry.id} hidden={selected !== index}
            role="tabpanel" aria-labelledby={"tab-" + entry.id} tabIndex={0} className="intern-panel surface-card">
            {selected === index && <InternshipDetails entry={entry} />}
          </div>
        ))}
      </div>
    </Section>
  );
}
