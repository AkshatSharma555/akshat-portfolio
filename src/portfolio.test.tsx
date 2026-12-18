/// <reference types="vitest/jsdom" />
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InternshipDetails } from "./components/sections/Experience";
import { internships } from "./constants/experience";
import App from "./App";
import { ThemeProvider } from "./hooks/ThemeProvider";
import { ResumeLink } from "./components/ui/HeroButtons";
import { Navbar } from "./components/layout/Navbar";
import { ProjectCard } from "./components/ui/ProjectCard";
import { hasProjectImage, projectsData } from "./constants/projects";
import html from "../index.html?raw";

import { Button, IconButton } from "./components/ui/Button";
import { headingLabel } from "./utils/headingLabel";
import { SectionHeading } from "./components/ui/SectionHeading";

beforeEach(() => {
  vi.stubGlobal("matchMedia", (media: string) => ({
    media, matches: false, addEventListener() {}, removeEventListener() {},
  }));
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  // Use the actual jsdom storage instead of Node 25's global Web Storage shim.
  vi.stubGlobal("localStorage", jsdom.window.localStorage);
  localStorage.clear();
  vi.stubGlobal("scrollTo", vi.fn());
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  history.replaceState(null, "", "/");
});

const app = () => render(<ThemeProvider><App /></ThemeProvider>);
const header = () => render(<ThemeProvider><Navbar /></ThemeProvider>);
const themeButton = () => screen.getByRole("button", { name: "Toggle Theme" });
const rootTheme = () => document.documentElement.classList;

it("renders the portfolio with its original portrait and ordered project collection", () => {
  app();
  expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("AKSHAT");
  expect(screen.getByAltText("Akshat Sharma").getAttribute("src")).toBe("/images/hero-portrait.png");
  const cards = document.querySelectorAll("#projects h3");
  expect(Array.from(cards, card => card.textContent)).toEqual(projectsData.map(p => p.title));
  expect(projectsData.map(p => p.id)).toEqual([
    "project-atlas", "engiverse", "wordautomate", "smart-vault", "my-estate-portal",
    "ai-news-summarizer", "ai-resume-builder", "whatsapp-analyzer", "mern-auth", "js-mini-projects",
  ]);
});

it("switches from dark to light and persists across a remount", async () => {
  const view = header();
  expect(rootTheme().contains("dark")).toBe(true);
  await userEvent.click(themeButton());
  expect(localStorage.getItem("theme")).toBe("light");
  view.unmount();
  document.documentElement.className = "dark";
  header();
  expect(rootTheme().contains("light")).toBe(true);
  await userEvent.click(themeButton());
  expect(rootTheme().contains("dark")).toBe(true);
});

it("rejects invalid stored theme values", () => {
  localStorage.setItem("theme", "invalid value");
  header();
  expect(localStorage.getItem("theme")).toBe("dark");
  expect(rootTheme().contains("dark")).toBe(true);
});

it("allows in-memory changes when storage reads and writes throw", async () => {
  const blocked = () => { throw new DOMException("Restricted", "SecurityError"); };
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(blocked);
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);
  header();
  expect(rootTheme().contains("dark")).toBe(true);
  await userEvent.click(themeButton());
  expect(rootTheme().contains("light")).toBe(true);
});

it("provides unique targets for all published navigation links", () => {
  app();
  const links = within(screen.getByRole("navigation")).getAllByRole("link");
  const fragments = links.filter(link => link.getAttribute("href")?.startsWith("#"));
  expect(fragments.map(link => link.getAttribute("href"))).toEqual(["#home", "#about", "#skills", "#services", "#projects", "#experience"]);
  for (const link of fragments) {
    expect(document.querySelectorAll(link.getAttribute("href") ?? "")).toHaveLength(1);
  }
});

it("navigates from the sole work CTA in the Hero to Projects", async () => {
  app();
  expect(screen.getAllByRole("link", { name: "Explore My Work" })).toHaveLength(1);
  const region = document.getElementById("home")!;
  await userEvent.click(within(region).getByRole("link", { name: "Explore My Work" }));
  await vi.waitFor(() => expect(location.hash).toBe("#projects"));
});

it("dismisses the menu on Escape, restores focus and closes on selection", async () => {
  const user = userEvent.setup();
  header();
  const toggle = screen.getByRole("button", { name: "Navigation menu" });
  const panel = document.getElementById("mobile-links")!;
  expect(toggle.getAttribute("aria-controls")).toBe(panel.id);
  await user.click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  await user.tab();
  expect(document.activeElement).toBe(within(panel).getByRole("link", { name: "About" }));
  await user.keyboard("{Escape}");
  expect(document.activeElement).toBe(toggle);
  expect(panel.hidden).toBe(true);
  await user.click(toggle);
  await user.click(within(panel).getByRole("link", { name: "Projects" }));
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
});

it("hides a missing resume and never advertises a missing contact section", async () => {
  app();
  await userEvent.click(screen.getByRole("button", { name: "Navigation menu" }));
  expect(screen.queryByRole("link", { name: /^contact$/i })).toBeNull();
  expect(document.querySelector('a[href="/resume.pdf"], a[href="#contact"]')).toBeNull();
  const missing = render(<ResumeLink />);
  expect(missing.container.childElementCount).toBe(0);
  expect(screen.queryByRole("button", { name: /^(resume|contact)$/i })).toBeNull();
});

it("shows one safe, project-specific video link when other destinations are missing", () => {
  const video = projectsData[3].links!.video;
  render(<ProjectCard project={{ ...projectsData[3], links: { video } }} />);
  const link = screen.getByRole("link", { name: "Demo Video for Smart Vault OS" });
  expect(screen.getAllByRole("link").filter(a => a.hasAttribute("target"))).toEqual([link]);
  expect(link.getAttribute("href")).toBe(video);
  expect(link.getAttribute("rel")).toContain("noopener");
  expect(link.getAttribute("rel")).toContain("noreferrer");
});

it("renders missing artwork without requesting a file or requiring actions", () => {
  const view = render(<ProjectCard project={{ ...projectsData[3],
    cover: { ...projectsData[3].cover, file: "absent.webp" }, links: undefined }} />);
  expect(view.container.querySelector("img")).toBeNull();
  expect(view.container.querySelector(".work-art svg")).toBeTruthy();
  expect(screen.getAllByRole("link")).toEqual([screen.getByRole("link", { name: /^View Project/ })]);
});

it("falls back on image failure and keeps project actions usable", () => {
  const view = render(<ProjectCard project={projectsData[1]} />);
  const image = screen.getByRole("img");
  expect(image.getAttribute("loading")).toBe("lazy");
  fireEvent.error(image);
  expect(screen.queryByRole("img")).toBeNull();
  expect(view.container.querySelector(".work-art svg")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Live Demo for EngiVerse" })).toBeTruthy();
});

it("publishes one copy of each approved project and only three features", () => {
  app();
  const work = within(document.getElementById("projects")!);
  const titles = work.getAllByRole("heading", { level: 3 }).map(item => item.textContent);
  expect(titles).toEqual([
    "Project Atlas", "EngiVerse", "WordAutomate", "Smart Vault OS", "My Estate Portal",
    "AI News Summarizer", "AI Resume Builder", "WhatsApp Chat Analyzer",
    "MERN Authentication System", "JavaScript Mini-Projects",
  ]);
  expect(work.getAllByRole("article")).toHaveLength(10);
  expect(new Set(projectsData.map(project => project.slug)).size).toBe(10);
  expect(projectsData.map(project => project.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  expect(projectsData.filter(project => project.featured !== "standard").map(project => project.title))
    .toEqual(titles.slice(0, 3));
  expect(work.queryByText(/MCA Analyzer/i)).toBeNull();
});

it("presents Atlas as a developing product with a concept and no unverified actions", () => {
  app();
  const atlas = within(screen.getByRole("article", { name: "Project Atlas" }));
  expect(atlas.getByText("Flagship Final Year Project")).toBeTruthy();
  expect(atlas.getByText("Active Development")).toBeTruthy();
  if (!hasProjectImage(projectsData[0].cover.file)) expect(atlas.getByText("Conceptual architecture")).toBeTruthy();
  expect(atlas.getByText(/Engineers make the final call/)).toBeTruthy();
  expect(atlas.getAllByRole("link")).toEqual([atlas.getByRole("link", { name: "View Project: Project Atlas" })]);
  expect(projectsData[0].implementedTechnologies).toEqual([]);
  expect(projectsData[0].plannedTechnologies).toContain("Prometheus");
  expect(atlas.queryByText("Prometheus")).toBeNull();
  expect(atlas.queryByRole("list", { name: "Selected technologies" })).toBeNull();
});

it("requests only published covers including both original screenshots and preserves their descriptions", () => {
  app();
  const images = Array.from(document.querySelectorAll<HTMLImageElement>("#projects img"));
  const sources = images.map(img => img.getAttribute("src"));
  expect(sources).toEqual(projectsData.filter(p => hasProjectImage(p.cover.file)).map(p => "/images/projects/" + p.cover.file));
  expect(sources).toEqual(expect.arrayContaining([
    "/images/projects/engiverse.png", "/images/projects/wordautomate.png",
  ]));
  for (const image of images) {
    expect(image.alt).toBeTruthy();
    if (image.src.endsWith(".png")) expect(image.alt).toMatch(/EngiVerse|WordAutomate/);
    expect(image.getAttribute("loading")).toBe("lazy");
    expect(image.getAttribute("width")).toBe("1600");
    expect(image.getAttribute("height")).toBe("900");
  }
});

it("exposes only the reviewed project destinations and preserves keyboard order", async () => {
  app();
  const work = within(document.getElementById("projects")!);
  const links = work.getAllByRole("link").filter(a => a.hasAttribute("target"));
  expect(links).toHaveLength(16);
  for (const link of links) {
    expect(link.getAttribute("href")).toMatch(/^https:\/\//);
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    expect(link.getAttribute("aria-label")).toContain(link.closest("article")!.querySelector("h3")!.textContent);
  }
  expect(links.some(link => link.getAttribute("href")?.includes("linkedin"))).toBe(false);
  const user = userEvent.setup();
  const row = document.getElementById("project-track")!;
  row.focus();
  const actions = within(row).getAllByRole("link");
  expect(actions).toHaveLength(26);
  for (const link of actions) {
    await user.tab();
    expect(document.activeElement).toBe(link);
  }
});

it("omits invalid destinations and keeps project content independent of profile CTAs", () => {
  render(<ProjectCard project={{ ...projectsData[2], links: { github: "#", live: "javascript:void(0)" } }} />);
  expect(screen.getAllByRole("link")).toEqual([screen.getByRole("link", { name: /^View Project/ })]);
  app();
  const work = document.getElementById("projects")!;
  expect(work.textContent).not.toMatch(/Explore My Work|Download Resume|700\+|10\+ Projects|9\.575/);
  expect(within(work).getByText("1st Place — INNOSPARK 2025 Ideathon")).toBeTruthy();
});

it("keeps the retired host and unverified production metadata out of HTML", () => {
  expect(html.toLowerCase()).not.toContain(["codewithakshat", "me"].join("."));
  const page = new DOMParser().parseFromString(html, "text/html");
  expect(page.querySelector('link[rel="canonical"], meta[property$=":url"]')).toBeNull();
  expect(page.title).toContain("Akshat Sharma");
});

it("supports named icon buttons and suppresses disabled and busy actions", async () => {
  const action = vi.fn();
  const user = userEvent.setup();
  render(<>
    <Button onClick={action} disabled>Download</Button>
    <Button loading variant="secondary" onClick={action}>Save</Button>
    <IconButton aria-label="Next card" onClick={action}><span aria-hidden="true">+</span></IconButton>
  </>);
  await user.click(screen.getByRole("button", { name: "Download" }));
  const busy = screen.getByRole("button", { name: "Save" });
  expect(busy.getAttribute("aria-busy")).toBe("true");
  await user.click(busy);
  expect(action).not.toHaveBeenCalled();
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Next card" }));
  await user.keyboard("{Enter}");
  expect(action).toHaveBeenCalledOnce();
});

it("keeps heading semantics with and without supporting content", () => {
  const view = render(<SectionHeading {...headingLabel("02 — Work")} title="Examples" description="Details" divider />);
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Examples");
  expect(screen.getByText("02")).toBeTruthy();
  expect(screen.getByText("Details")).toBeTruthy();
  view.rerender(<SectionHeading {...headingLabel("Work")} title="Examples" />);
  expect(screen.queryByText("Details")).toBeNull();
  expect(screen.queryByText("02")).toBeNull();
  expect(screen.getByText("Work")).toBeTruthy();
});

it("makes the skip link the first keyboard destination and exposes five section headings", async () => {
  app();
  const user = userEvent.setup();
  await user.tab();
  const skip = screen.getByRole("link", { name: "Skip to content" });
  expect(document.activeElement).toBe(skip);
  expect(skip.getAttribute("href")).toBe("#" + screen.getByRole("main").id);
  expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(5);
});

it("renders static, immediately readable content for reduced motion", () => {
  vi.stubGlobal("matchMedia", (media: string) => ({
    matches: media.includes("reduced-motion") || media.includes("pointer: fine"),
    addEventListener() {}, removeEventListener() {},
  }));
  app();
  expect(document.querySelector("canvas, .stack-track, .global-spotlight")).toBeNull();
  expect(screen.getByText("Software Engineer & AI Builder")).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Pause animations" })).toBeNull();
  expect(screen.getByRole("tabpanel", { name: /MUQuestionPapers/ })).toBeTruthy();
  for (const title of screen.getAllByRole("heading")) {
    expect(title.closest('[style*="opacity: 0"]')).toBeNull();
  }
  expect(within(screen.getByRole("group", { name: "Technology stack" })).getAllByText("React.js")).toHaveLength(1);
});

it("pauses animated content without losing the technology list or theme", async () => {
  app();
  const user = userEvent.setup();
  const stack = screen.getByRole("group", { name: "Technology stack" });
  expect(within(stack).getAllByRole("listitem")).toHaveLength(13);
  await user.click(screen.getByRole("button", { name: "Pause animations" }));
  expect(stack.querySelector(".stack-track")).toBeNull();
  expect(within(stack).getAllByRole("listitem")).toHaveLength(13);
  await user.click(themeButton());
  expect(rootTheme().contains("light")).toBe(true);
  await user.click(screen.getByRole("button", { name: "Resume animations" }));
  expect(stack.querySelector(".stack-track")).toBeTruthy();
});

it("presents the approved identity, positioning and milestones as readable text", () => {
  app();
  const home = within(document.getElementById("home")!);
  expect(home.getByRole("heading", { name: "Akshat Sharma" })).toBeTruthy();
  expect(home.getByText("Open to meaningful collaborations")).toBeTruthy();
  expect(home.getByText("Software Engineer & AI Builder")).toBeTruthy();
  expect(home.getByText("Mumbai, India")).toBeTruthy();
  expect(home.getByText("I build intelligent, scalable, and user-centric digital products at the intersection of software engineering, artificial intelligence, and modern web technologies.")).toBeTruthy();
  expect(home.getAllByRole("term")).toHaveLength(2);
  expect(home.queryByText(/CGPA|9\.575/)).toBeNull();
  for (const [label, value] of [["DSA Problems", "700+"], ["Projects", "10+"]]) {
    expect(home.getByText(label, { selector: "dt" }).nextElementSibling?.textContent).toBe(value);
  }
});

it("exposes labeled public profiles with safe new tabs and a direct email action", () => {
  app();
  const home = within(document.getElementById("home")!);
  const profiles = {
    GitHub: "https://github.com/AkshatSharma555",
    LinkedIn: "https://www.linkedin.com/in/akshat-sharma-6664422b3",
    LeetCode: "https://leetcode.com/u/Akshat_Sharma_518/",
  };
  for (const [name, href] of Object.entries(profiles)) {
    const link = home.getByRole("link", { name });
    expect(link.getAttribute("href")).toBe(href);
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
    expect(link.getAttribute("rel")).toContain("noreferrer");
  }
  const email = home.getByRole("link", { name: "Email" });
  expect(email.getAttribute("href")).toBe("mailto:s.akshat340@gmail.com");
  expect(email.hasAttribute("target")).toBe(false);
});

it("offers the verified download only in the Hero, including when the menu is open", async () => {
  app();
  const toggle = screen.getByRole("button", { name: "Navigation menu" });
  await userEvent.click(toggle);
  const downloads = screen.getAllByRole("link", { name: "Download Resume" });
  expect(downloads).toHaveLength(1);
  expect(downloads[0].closest("section")?.id).toBe("home");
  expect(within(screen.getByRole("navigation")).queryByRole("link", { name: /resume/i })).toBeNull();
  for (const link of downloads) {
    expect(link.getAttribute("href")).toBe("/documents/Akshat-Sharma-Resume.pdf");
    expect(link.hasAttribute("download")).toBe(true);
  }
});

it("distinguishes a viewer fallback from a direct document download", () => {
  render(<ResumeLink resume={{ kind: "viewer", href: "https://example.org/view" }} />);
  const link = screen.getByRole("link", { name: "View Resume" });
  expect(link.hasAttribute("download")).toBe(false);
  expect(link.getAttribute("rel")).toBe("noopener noreferrer");
});

it("renders each technology once to assistive technology across motion changes", async () => {
  app();
  const stack = within(screen.getByRole("group", { name: "Technology stack" }));
  const labels = () => stack.getAllByRole("listitem").map(item => item.textContent);
  const moving = labels();
  expect(new Set(moving).size).toBe(13);
  await userEvent.click(screen.getByRole("button", { name: "Pause animations" }));
  expect(labels()).toEqual(moving);
  await userEvent.click(screen.getByRole("button", { name: "Resume animations" }));
  expect(labels()).toEqual(moving);
});

it("keeps the academic snapshot in About without promotional statistics or actions", () => {
  app();
  const section = document.getElementById("about")!;
  const about = within(section);
  expect(about.getByText("CGPA").nextElementSibling?.textContent).toBe("9.575/10");
  expect(screen.getAllByText("9.575/10")).toHaveLength(1);
  for (const fact of ["2023–2027", "Bachelor of Engineering · Information Technology",
    "SIES Graduate School of Technology", "Navi Mumbai, India"]) {
    expect(about.getByText(fact)).toBeTruthy();
  }
  expect(section.textContent).not.toMatch(/10\+|700\+|project|internship|hackathon|explore my work|9\.49/i);
  expect(about.queryByRole("link")).toBeNull();
});

it("distinguishes learning interests from the four ordered engineering stages", () => {
  app();
  const focus = within(screen.getByRole("complementary", { name: "Current focus" }));
  expect(focus.getAllByRole("listitem").map(item => item.textContent)).toEqual([
    "Scalable System Design", "Cloud & DevOps", "AI-powered Systems", "Backend Architecture",
  ]);
  const cycle = within(screen.getByRole("list", { name: "Engineering cycle" }));
  expect(cycle.getAllByRole("listitem").map(item => item.textContent)).toEqual(["Think", "Build", "Ship", "Improve"]);
});

it("publishes numbered sections in navigation order with unique IDs", () => {
  app();
  const sections = Array.from(document.querySelectorAll("main > section"));
  expect(sections.map(section => section.id)).toEqual(["home", "about", "skills", "services", "projects", "experience"]);
  expect(sections.slice(1).map(section => section.querySelector("header p")?.textContent?.replace(/\s/g, ""))).toEqual([
    "01—BEHINDTHECODE", "02—TECHNICALARSENAL", "03—WHATIDO", "04—FEATUREDWORK", "05—PROFESSIONALEXPERIENCE",
  ]);
  const ids = Array.from(document.querySelectorAll("[id]"), node => node.id);
  expect(new Set(ids).size).toBe(ids.length);
});

it("supports Skills by desktop link and mobile keyboard with menu dismissal", async () => {
  app();
  const user = userEvent.setup();
  await user.click(screen.getByRole("link", { name: "Skills" }));
  await vi.waitFor(() => expect(location.hash).toBe("#skills"));
  history.replaceState(null, "", "/");
  const toggle = screen.getByRole("button", { name: "Navigation menu" });
  await user.click(toggle);
  await user.tab();
  await user.tab();
  expect(document.activeElement).toBe(within(document.getElementById("mobile-links")!).getByRole("link", { name: "Skills" }));
  await user.keyboard("{Enter}");
  await vi.waitFor(() => expect(location.hash).toBe("#skills"));
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
});

it("exposes all approved skills by category and a curated subset in the marquee", () => {
  app();
  const catalog = within(document.getElementById("skills")!);
  const expected = [
    ["Programming Languages", ["Java", "JavaScript", "Python", "SQL"]],
    ["Frontend Engineering", ["React.js", "TypeScript", "Tailwind CSS", "Redux", "HTML5", "CSS3"]],
    ["Backend Engineering", ["Node.js", "Express.js", "FastAPI", "RESTful APIs", "JWT Authentication", "Socket.io"]],
    ["Databases", ["MongoDB", "MySQL", "Firebase Realtime Database", "Mongoose"]],
    ["AI & Intelligent Systems", ["Gemini API", "Natural Language Processing", "AI Workflow Automation", "Machine Learning fundamentals"]],
    ["Cloud & DevOps", ["AWS Fundamentals", "Microsoft Azure", "Vercel", "Render", "Cloudflare", "GitHub Actions"]],
    ["Developer Toolkit", ["Git", "GitHub", "VS Code", "Postman", "Figma", "IntelliJ IDEA"]],
    ["Computer Science Fundamentals", ["Data Structures & Algorithms", "Object-Oriented Programming", "Database Management Systems", "Operating Systems", "Computer Networks"]],
  ] as const;
  expect(catalog.getAllByRole("article")).toHaveLength(expected.length);
  for (const [name, items] of expected) {
    const group = within(catalog.getByRole("article", { name }));
    expect(group.getAllByRole("listitem").map(item => item.textContent)).toEqual(items);
  }
  const preview = within(screen.getByRole("group", { name: "Technology stack" }));
  for (const item of preview.getAllByRole("listitem")) {
    expect(catalog.getByText(item.textContent!)).toBeTruthy();
  }
});

it("publishes six distinct service outcomes without the retired multimedia offer", () => {
  app();
  const services = within(document.getElementById("services")!);
  expect(services.getAllByRole("heading", { level: 3 }).map(node => node.textContent)).toEqual([
    "Full-Stack Product Development", "Backend & API Engineering", "AI-Powered Applications",
    "Workflow Automation", "Cloud & Deployment", "System Design & Architecture",
  ]);
  for (const outcome of [/complete, usable web applications/, /authentication workflows/,
    /automate complex tasks/, /document processing/, /accessible hosted environments/, /organized application components/]) {
    expect(services.getByText(outcome)).toBeTruthy();
  }
  expect(services.queryByText(/multimedia|system visualization|AI-Driven Content/i)).toBeNull();
  expect(services.queryByRole("link")).toBeNull();
});

it("synchronizes the single carousel with arrows, keyboard, scroll boundaries and motion preferences", async () => {
  app();
  const row = screen.getByRole("region", { name: "Project collection" });
  const previous = screen.getByRole("button", { name: "Previous projects" }) as HTMLButtonElement;
  const next = screen.getByRole("button", { name: "Next projects" }) as HTMLButtonElement;
  const progress = screen.getByRole("progressbar", { name: "Project scroll position" });
  const links = within(row).getAllByRole("link", { name: /^View Project/ });
  expect(links.map(a => a.getAttribute("href"))).toEqual(projectsData.map(p => "/projects/" + p.slug));
  const move = vi.fn(({ left }: { left: number }) => { row.scrollLeft = left; });
  Object.defineProperties(row, {
    clientWidth: { value: 1180 },
    scrollWidth: { value: 2980 },
    scrollTo: { value: move },
  });
  vi.spyOn(row.children[1], "getBoundingClientRect").mockReturnValue({ left: 300 } as DOMRect);
  fireEvent(window, new Event("resize"));
  expect(previous.disabled).toBe(true);
  expect(next.disabled).toBe(false);
  fireEvent.click(next);
  expect(move).toHaveBeenCalledWith({ left: 300, behavior: "smooth" });
  row.scrollLeft = 900;
  fireEvent.scroll(row);
  expect(progress.getAttribute("aria-valuenow")).toBe("50");
  expect(previous.disabled).toBe(false);
  fireEvent.click(screen.getByRole("button", { name: "Pause animations" }));
  fireEvent.click(previous);
  expect(move).toHaveBeenLastCalledWith({ left: 600, behavior: "instant" });
  expect(progress.getAttribute("aria-valuenow")).toBe("33");
  row.focus();
  await userEvent.keyboard("{ArrowRight}");
  expect(move).toHaveBeenLastCalledWith({ left: 900, behavior: "instant" });
  expect(progress.getAttribute("aria-valuenow")).toBe("50");
  row.scrollLeft = 1799.8;
  fireEvent.scroll(row);
  expect(progress.getAttribute("aria-valuenow")).toBe("100");
  expect(next.disabled).toBe(true);
  fireEvent.click(next);
  expect(move).toHaveBeenCalledTimes(3);
});

it("filters the gallery by title, technology and category and recovers from an empty result", async () => {
  history.replaceState(null, "", "/projects");
  app();
  const user = userEvent.setup();
  const input = await screen.findByRole("searchbox");
  const cards = () => screen.queryAllByRole("article").map(card => within(card).getByRole("heading").textContent);
  expect(cards()).toEqual(projectsData.map(p => p.title));
  await user.type(input, "vAuLt");
  expect(cards()).toEqual(["Smart Vault OS"]);
  await user.clear(input);
  await user.type(input, "firebase");
  expect(cards()).toEqual(["EngiVerse", "Smart Vault OS"]);
  await user.selectOptions(screen.getByRole("combobox"), "IoT & Security");
  expect(cards()).toEqual(["Smart Vault OS"]);
  await user.type(input, "zzz");
  expect(cards()).toEqual([]);
  expect(screen.getByRole("status").textContent).toMatch(/No matching projects/);
  await user.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(location.search).toBe("");
  expect(cards()).toHaveLength(10);
});

it.each(projectsData)("resolves $slug directly with adjacent projects in editorial order", async project => {
  history.replaceState(null, "", "/projects/" + project.slug);
  app();
  expect(await screen.findByRole("heading", { level: 1, name: project.title })).toBeTruthy();
  expect(document.title).toContain(project.title);
  expect(screen.getByText(project.details!.problem!)).toBeTruthy();
  expect(screen.getByText(project.details!.solution!)).toBeTruthy();
  const directions = within(screen.getByRole("navigation", { name: "Project navigation" }));
  const neighbors = projectsData.filter(p => Math.abs(p.order - project.order) === 1);
  expect(directions.getAllByRole("link").map(a => a.getAttribute("href")))
    .toEqual(neighbors.map(p => "/projects/" + p.slug));
  expect(screen.queryByText("Testing")).toBeNull();
});

it("keeps theme and pause across gallery, detail and home fragment navigation", async () => {
  const user = userEvent.setup();
  app();
  await user.click(themeButton());
  await user.click(screen.getByRole("button", { name: "Pause animations" }));
  await user.click(screen.getByRole("link", { name: "View All Projects" }));
  await user.click(await screen.findByRole("link", { name: "View Project: Project Atlas" }));
  expect(screen.getByText("Proposed architecture")).toBeTruthy();
  await user.click(screen.getByRole("link", { name: /Next project.*EngiVerse/ }));
  expect(location.pathname).toBe("/projects/engiverse");
  expect(rootTheme().contains("dark")).toBe(false);
  expect(screen.getByRole("button", { name: "Resume animations" })).toBeTruthy();
  await user.click(screen.getByRole("link", { name: "Projects" }));
  expect(location.pathname + location.hash).toBe("/#projects");
  expect(document.activeElement).toBe(document.getElementById("projects"));
  expect(localStorage.getItem("theme")).toBe("light");
});

it("offers a working gallery escape for unknown project addresses", async () => {
  history.replaceState(null, "", "/projects/unpublished");
  app();
  expect(await screen.findByRole("heading", { name: "Page not found" })).toBeTruthy();
  expect(document.title).toContain("Page not found");
  await userEvent.click(screen.getByRole("link", { name: "Browse projects" }));
  expect(screen.getByRole("searchbox")).toBeTruthy();
});

it("opens the newest of exactly three approved internships and separates leadership from the role", () => {
  app();
  const experience = within(document.getElementById("experience")!);
  const tabs = experience.getAllByRole("tab");
  expect(tabs.map(tab => tab.querySelector("strong")!.textContent)).toEqual([
    "MUQuestionPapers.com", "SIES Graduate School of Technology", "Nelumbus Technologies LLP",
  ]);
  expect(experience.getByRole("tab", { selected: true })).toBe(tabs[0]);
  const panel = within(experience.getByRole("tabpanel"));
  expect(panel.getByRole("heading").textContent).toBe("DevOps & Automation Engineer Intern");
  expect(panel.getByText("Project Lead")).toBeTruthy();
  expect(panel.getByText("March 2026 – July 2026")).toBeTruthy();
  expect(panel.getByText("120 days")).toBeTruthy();
  expect(panel.getByText(/Led three divisions/)).toBeTruthy();
  expect(panel.getByText("Emerging Leadership Excellence Intern Award")).toBeTruthy();
  expect(panel.getByRole("link").getAttribute("href")).toBe("https://www.linkedin.com/company/muquestionpapers/");
  expect(document.querySelector('object[data*="/credentials/"]')).toBeNull();
  expect(experience.queryByText(/700\+|9\.575|Download Resume|Explore My Work|Microsoft|Edunet|AICTE/i)).toBeNull();
});

it("switches work context with roving keyboard focus and wraps across both ends", async () => {
  app();
  const user = userEvent.setup();
  const list = within(screen.getByRole("tablist", { name: "Internships" }));
  const tabs = list.getAllByRole("tab");
  tabs[0].focus();
  await user.keyboard("{ArrowDown}");
  expect(document.activeElement).toBe(tabs[1]);
  expect(list.getByRole("tab", { selected: true })).toBe(tabs[1]);
  let panel = within(document.getElementById("panel-sies")!);
  expect(panel.getByText("July 2025 – January 2026")).toBeTruthy();
  expect(panel.getByText("Institutional Alumni Portal")).toBeTruthy();
  expect(panel.getByRole("heading").textContent).toBe("Frontend Web Developer Intern");
  expect(panel.queryByRole("button", { name: "View Award" })).toBeNull();
  expect(panel.queryByText(/Excellence/)).toBeNull();
  await user.keyboard("{End}");
  panel = within(document.getElementById("panel-nelumbus")!);
  expect(panel.getByText("June 2025 – July 2025")).toBeTruthy();
  expect(panel.getByRole("heading").textContent).toBe("Java Developer Intern");
  expect(panel.getByText("DocAI — AI-Powered Document Interaction Platform")).toBeTruthy();
  expect(panel.getByText(/Cohere Embed v3/)).toBeTruthy();
  expect(panel.queryByRole("link")).toBeNull();
  expect(panel.queryByRole("button", { name: /Appreciation/ })).toBeNull();
  await user.keyboard("{ArrowDown}");
  expect(document.activeElement).toBe(tabs[0]);
  await user.keyboard("{ArrowUp}");
  expect(document.activeElement).toBe(tabs[2]);
  await user.keyboard("{Home}");
  expect(document.activeElement).toBe(tabs[0]);
});

it("keeps work details accessible without any credential or recognition", () => {
  render(<InternshipDetails entry={{ ...internships[0], credentials: [], recognition: undefined }} />);
  expect(screen.getByText("Project Lead")).toBeTruthy();
  expect(screen.queryByRole("button")).toBeNull();
  expect(screen.queryByText(/Excellence/)).toBeNull();
});

function mockNativeDialog() {
  // jsdom has no top layer. Browser QA exercises actual showModal and Escape.
  const proto = HTMLDialogElement.prototype;
  if (!proto.showModal) Object.defineProperty(proto, "showModal", {
    configurable: true, value(this: HTMLDialogElement) { this.open = true; },
  });
  if (!proto.close) Object.defineProperty(proto, "close", {
    configurable: true, value(this: HTMLDialogElement) { this.open = false; },
  });
}

it("pairs each credential with its original PDF for preview, opening and download and restores focus after dismissal", async () => {
  mockNativeDialog();
  app();
  const user = userEvent.setup();
  const tabs = within(screen.getByRole("tablist", { name: "Internships" })).getAllByRole("tab");
  for (const [index, kind, file] of [
    [0, "Certificate", "muquestionpapers"], [0, "Award", "muquestionpapers-award"],
    [1, "Certificate", "sies"], [2, "Certificate", "nelumbus"],
  ] as const) {
    await user.click(tabs[index]);
    const action = screen.getByRole("button", { name: "View " + kind });
    await user.click(action);
    const dialog = await screen.findByRole("dialog");
    const viewer = within(dialog);
    const close = viewer.getByRole("button", { name: "Close credential" });
    expect(document.activeElement).toBe(close);
    const path = "/credentials/" + file + ".pdf";
    const preview = dialog.querySelector("object")!;
    expect(preview.type).toBe("application/pdf");
    expect(new URL(preview.data).pathname).toBe(path);
    const open = viewer.getByRole("link", { name: "Open PDF in new tab" });
    expect(open.getAttribute("href")).toBe(path);
    expect(open.getAttribute("rel")).toBe("noopener noreferrer");
    const pdf = viewer.getByRole("link", { name: "Download PDF" });
    expect(pdf.hasAttribute("download")).toBe(true);
    expect(pdf.getAttribute("href")).toBe(path);
    await user.click(viewer.getByRole("button", { name: "Zoom in" }));
    expect(viewer.getByRole("region").getAttribute("data-expanded")).toBe("true");
    await user.click(viewer.getByRole("button", { name: "Fit to window" }));
    if (kind === "Award") await user.click(close);
    else fireEvent(dialog, new Event("cancel", { cancelable: true }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(action);
  }
}, 15000);

it("retains the safe PDF fallback if a credential preview fails", async () => {
  mockNativeDialog();
  app();
  await userEvent.click(screen.getByRole("button", { name: "View Certificate" }));
  const viewer = within(await screen.findByRole("dialog"));
  fireEvent.error(document.querySelector("dialog object")!);
  expect(viewer.getByRole("alert").textContent).toContain("Preview unavailable");
  expect(viewer.queryByRole("button", { name: "Zoom in" })).toBeNull();
  expect(viewer.getByRole("link", { name: "Download PDF" }).getAttribute("href")).toBe("/credentials/muquestionpapers.pdf");
});

it.each(["/projects", "/projects/engiverse"])("returns from %s to Experience with theme and pause preserved", async path => {
  history.replaceState(null, "", path);
  app();
  await screen.findByRole("heading", { level: 1 });
  await userEvent.click(themeButton());
  await userEvent.click(screen.getByRole("button", { name: "Pause animations" }));
  const link = screen.getByRole("link", { name: "Experience" });
  expect(link.getAttribute("href")).toBe("/#experience");
  await userEvent.click(link);
  expect(location.pathname + location.hash).toBe("/#experience");
  expect(document.activeElement).toBe(document.getElementById("experience"));
  expect(rootTheme().contains("dark")).toBe(false);
  expect(screen.getByRole("button", { name: "Resume animations" })).toBeTruthy();
  expect(screen.getByRole("tabpanel", { name: /MUQuestionPapers/ })).toBeTruthy();
});
