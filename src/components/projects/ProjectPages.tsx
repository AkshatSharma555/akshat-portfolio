import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { projectsData, type ProjectType } from "../../constants/projects";
import { profile } from "../../constants/profile";
import { Button } from "../ui/Button";
import { ProjectCard } from "../ui/ProjectCard";
import { ProjectActions, ProjectPreview } from "../ui/ProjectMedia";
import "./project-pages.css";

const categories = [...new Set(projectsData.map(project => project.category))];

function Gallery() {
  const params = new URLSearchParams(location.search);
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState(categories.find(item => item === params.get("category")) ?? "");

  function filter(value: string, group: string) {
    setQuery(value);
    setCategory(group);
    const url = new URL(location.href);
    if (value) url.searchParams.set("q", value);
    else url.searchParams.delete("q");
    if (group) url.searchParams.set("category", group);
    else url.searchParams.delete("category");
    history.replaceState(history.state, "", url);
  }

  const matches = projectsData.filter(project => {
    const searchable = [project.title, ...project.implementedTechnologies, ...(project.domains ?? [])];
    return (!category || project.category === category) &&
      searchable.some(value => value.toLowerCase().includes(query.trim().toLowerCase()));
  });

  return (
    <>
      <a href="/#projects" className="inline-action"><ArrowLeft aria-hidden="true" size={17} />Back to portfolio</a>
      <h1 className="type-section">All projects</h1>
      <div className="project-filters" role="search" aria-label="Filter projects">
        <label>
          <Search size={18} aria-hidden="true" />
          <input type="search" aria-label="Search projects" placeholder="Search by name or technology"
            value={query} onChange={e => filter(e.target.value, category)} />
        </label>
        <select aria-label="Project category" value={category} onChange={e => filter(query, e.target.value)}>
          <option value="">All categories</option>
          {categories.map(group => <option key={group}>{group}</option>)}
        </select>
        <Button variant="ghost" disabled={!query && !category} onClick={() => filter("", "")}>Clear filters</Button>
      </div>
      <p role="status" className={matches.length ? "sr-only" : "surface-card p-8 text-center"}>
        {matches.length ? matches.length + " results" : "No matching projects. Try another name or technology, or clear the filters."}
      </p>
      <div className="project-gallery">
        {matches.map(project => <ProjectCard key={project.id} project={project} gallery />)}
      </div>
    </>
  );
}

function DetailList({ title, items, ordered }: { title: string; items?: string[]; ordered?: boolean }) {
  if (!items?.length) return null;
  const List = ordered ? "ol" : "ul";
  return (
    <section>
      <h2 className="type-card">{title}</h2>
      <List>{items.map(item => <li key={item}>{item}</li>)}</List>
    </section>
  );
}

function ProjectDetail({ project }: { project: ProjectType }) {
  const index = projectsData.indexOf(project);
  const previous = projectsData[index - 1];
  const next = projectsData[index + 1];
  const details = project.details;

  return (
    <article className="case-study">
      <a className="inline-action" href="/projects"><ArrowLeft aria-hidden="true" size={17} />All projects</a>
      <div className="case-lead">
        <header>
          <p className="label eyebrow">{project.category}</p>
          <h1 className="type-section">{project.title}</h1>
          {project.subtitle && <p className="font-semibold">{project.subtitle}</p>}
          {project.status && <p className="work-status">{project.status}</p>}
          {project.distinction && <p className="highlight font-semibold">{project.distinction}</p>}
          <p className="description">{project.description}</p>
          <ProjectActions project={project} />
        </header>
        <div className="project-art"><ProjectPreview project={project} /></div>
      </div>
      <div className="case-content">
        <div>
          {details?.overview && <p className="description">{details.overview}</p>}
          {details?.problem && <section><h2 className="type-card">The problem</h2><p>{details.problem}</p></section>}
          {details?.solution && <section><h2 className="type-card">Engineering approach</h2><p>{details.solution}</p></section>}
          <DetailList title="Key features" items={details?.features} />
          <DetailList title="Contributions" items={details?.contributions} />
          <DetailList title="Technical challenges" items={details?.challenges} />
          <DetailList title="Testing" items={details?.testing} />
          {details?.deployment && <section><h2 className="type-card">Deployment</h2><p>{details.deployment}</p></section>}
          <DetailList title="Limitations" items={details?.limitations} />
        </div>
        <div>
          <DetailList title="Technology stack" items={project.implementedTechnologies} />
          <DetailList title="Planned technologies" items={project.plannedTechnologies} />
          <DetailList title={project.plannedTechnologies?.length ? "Proposed architecture" : "Architecture"}
            items={details?.architecture} ordered />
        </div>
      </div>
      <nav className="case-nav" aria-label="Project navigation">
        {previous && <a href={"/projects/" + previous.slug}><ArrowLeft aria-hidden="true" size={18} />
          <span><small>Previous project</small>{previous.title}</span></a>}
        {next && <a href={"/projects/" + next.slug}><span><small>Next project</small>{next.title}</span>
          <ArrowRight aria-hidden="true" size={18} /></a>}
      </nav>
    </article>
  );
}

export default function ProjectPages({ path }: { path: string }) {
  const gallery = path === "/projects";
  const project = projectsData.find(item => path === "/projects/" + item.slug);
  const title = gallery ? "All projects" : project?.title ?? "Page not found";
  useEffect(() => {
    const original = document.title;
    document.title = title + " | " + profile.name;
    return () => { document.title = original; };
  }, [title]);
  return (
    <div className="shell project-page">
      {gallery ? <Gallery /> : project ? <ProjectDetail project={project} /> : (
        <div className="project-missing">
          <p className="label">404 · {profile.name}</p>
          <h1 className="type-section">Page not found</h1>
          <p className="description">This address doesn’t match a published page.</p>
          <a className="btn btn-primary" href="/projects">Browse projects</a>
        </div>
      )}
    </div>
  );
}
