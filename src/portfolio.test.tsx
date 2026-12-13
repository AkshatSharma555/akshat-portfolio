/// <reference types="vitest/jsdom" />
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { ThemeProvider } from "./hooks/ThemeProvider";
import { Navbar } from "./components/layout/Navbar";
import { ProjectCard } from "./components/ui/ProjectCard";
import { projectsData } from "./constants/projects";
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
    "engiverse", "wordautomate", "smart-vault", "whatsapp-analyzer", "ai-resume-builder",
    "my-estate-portal", "mca-analyzer", "ai-news-summarizer", "mern-auth", "js-mini-projects",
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
  expect(links.map(link => link.getAttribute("href"))).toEqual(["#home", "#about", "#services", "#projects"]);
  for (const link of links) {
    expect(document.querySelectorAll(link.getAttribute("href") ?? "")).toHaveLength(1);
  }
});

it.each(["View Projects", "Explore My Work"])("%s navigates to Projects", async name => {
  app();
  await userEvent.click(screen.getByRole("link", { name }));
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

it("does not advertise the missing PDF or contact destination", async () => {
  app();
  await userEvent.click(screen.getByRole("button", { name: "Navigation menu" }));
  expect(screen.queryByRole("link", { name: /^(resume|contact)$/i })).toBeNull();
  expect(screen.queryByRole("button", { name: /^(resume|contact)$/i })).toBeNull();
});

it("renders only available safe external links with project-specific names", () => {
  const project = projectsData[6];
  render(<ProjectCard project={project} index={0} />);
  const link = screen.getByRole("link", { name: "Demo Video for MCA Analyzer" });
  expect(screen.getAllByRole("link")).toHaveLength(1);
  expect(link.getAttribute("href")).toBe(project.links.video);
  expect(link.getAttribute("rel")).toContain("noopener");
  expect(link.getAttribute("rel")).toContain("noreferrer");
});

it("renders missing previews without requesting an image or requiring links", () => {
  render(<ProjectCard project={{ ...projectsData[2], links: {} }} index={0} />);
  expect(screen.queryByRole("img")).toBeNull();
  expect(screen.queryByRole("link")).toBeNull();
  expect(screen.getByText("Preview unavailable")).toBeTruthy();
});

it("falls back when a published image fails to load", () => {
  render(<ProjectCard project={projectsData[0]} index={0} />);
  const image = screen.getByRole("img");
  expect(image.getAttribute("loading")).toBe("lazy");
  fireEvent.error(image);
  expect(screen.queryByRole("img")).toBeNull();
  expect(screen.getByText("Preview unavailable")).toBeTruthy();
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

it("makes the skip link the first keyboard destination and exposes three section headings", async () => {
  app();
  const user = userEvent.setup();
  await user.tab();
  const skip = screen.getByRole("link", { name: "Skip to content" });
  expect(document.activeElement).toBe(skip);
  expect(skip.getAttribute("href")).toBe("#" + screen.getByRole("main").id);
  expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(3);
});

it("renders static, immediately readable content for reduced motion", () => {
  vi.stubGlobal("matchMedia", (media: string) => ({
    matches: media.includes("reduced-motion") || media.includes("pointer: fine"),
    addEventListener() {}, removeEventListener() {},
  }));
  app();
  expect(document.querySelector("canvas, .stack-track, .global-spotlight")).toBeNull();
  expect(screen.getByText("SOFTWARE ENGINEER")).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Pause animations" })).toBeNull();
  for (const title of screen.getAllByRole("heading")) {
    expect(title.closest('[style*="opacity: 0"]')).toBeNull();
  }
  expect(within(screen.getByRole("group", { name: "Technology stack" })).getAllByText("React")).toHaveLength(1);
});

it("pauses animated content without losing the technology list or theme", async () => {
  app();
  const user = userEvent.setup();
  const stack = screen.getByRole("group", { name: "Technology stack" });
  expect(within(stack).getAllByRole("listitem")).toHaveLength(16);
  await user.click(screen.getByRole("button", { name: "Pause animations" }));
  expect(stack.querySelector(".stack-track")).toBeNull();
  expect(within(stack).getAllByRole("listitem")).toHaveLength(16);
  await user.click(themeButton());
  expect(rootTheme().contains("light")).toBe(true);
  await user.click(screen.getByRole("button", { name: "Resume animations" }));
  expect(stack.querySelector(".stack-track")).toBeTruthy();
});
