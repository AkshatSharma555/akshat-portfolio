# Issue register and delivery order

## Batch 06 • 18 December 2026

The owner narrowed Batch 06 to professional internships, associated credentials and leadership context. Education remains deferred. Review the three entries and approved original documents before authorizing the next batch. Prepare a dated coding snapshot for Batch 07 only when requested.

## Batch 05 final • 16 December 2026

The final project batch supersedes the separate 05B and 05C plans. It delivers the compact carousel, shared cards, gallery, detail routes, link rechecks and media discovery. Add owner-approved media using the [manifest](PROJECT_IMAGE_MANIFEST.md) when available. Verify deep links on an authorized Vercel preview before release. Batch 06 remains gated on owner approval and verified experience, education and leadership information.

## Batch 05A • 15 December 2026

05A delivers the approved public order, repository evidence, typed catalog and homepage showcase. After approval, 05B covers a separate gallery, filters, slug routes and evidence-backed case studies. Plan scoped SPA rewrites for direct refresh. 05C covers the eight remaining images, link rechecks and final polish. No later batch started.

## Batch 04 • 15 December 2026

About, Technical Arsenal, Services and navigation changes delivered locally. Before Batch 05, request real screenshots for the eight missing previews, confirmed repository/demo/video URLs, and approved problem, role, architecture, implementation, testing, deployment and outcome notes per project. Preserve the ten-item sequence and missing-image fallbacks until approved. Reserve internships for Experience and the hackathon result for Achievements. No later batch work started.

## Batch 03 • 15 December 2026

Landing composition, accessible profile actions, local resume, current shared metrics and responsive navigation are implemented. Keep detailed coding statistics deferred until Batch 07. Confirm the About narrative, existing stats, skills grouping, technology list and service descriptions with the owner before Batch 04. Preserve projects for Batch 05. Revisit native zoom and physical device coverage in QA. No subsequent batch has started.

## Batch 02 disposition

- A10 foundation implemented. Semantic headings, skip link, focus, menu and controls, single accessible technology list. Continue assistive technology and zoom checks.
- A11 foundation implemented. Semantic colors and verified flat text pairs. Recheck composites with each section change.
- A12 shared motion policy, pause, visibility gates and event-driven drawing implemented. Device profiling remains a later gate.
- A14 smaller JS and CSS relative to Batch 01. Keep image optimization in scope for Batch 05/14. A15 adds five behavior tests.
- A16 tablet rhythm improved. Batch 03, after approval, focuses on landing composition, navigation and owner-approved positioning. Existing missing media and unverified destinations stay deferred. No new scope started.

## Previous checkpoints

## Batch 01 disposition

- Resolved in scope — A01 build, A02 advisory baseline, A03 published navigation, A04 work CTAs, A06 tablet/menu, A07 lint, A15 initial automated foundation.
- Mitigated pending owner assets — A05 resume hidden, A08 two unavailable links archived, A09 eight missing previews handled without requests.
- Partial — A10 menu and external links improved, A11 storage handled, A12 navigation motion and cleanup, A13 retired domain removed, A14 lazy images and unused router removed, A17 ignore rules updated. Remaining work includes About heading, marquee, contrast, motion policy, domain selection, hosting verification, media optimization and LTS adoption.
- A16 remains deferred. Batch 02 needs explicit approval. See [Batch 01 report](reports/BATCH_01_STABILIZATION_REPORT.md).

## Historical Batch 00 register

P0 is reserved for release blockers or severe security exposure. P1 covers major user or engineering failures, P2 quality and maintainability, P3 polish. Paths below use src/components for component names and src for config, constants and hooks. Numbers in the final column indicate suggested batches, not authorization.

| ID | Priority / category | File and evidence | Recommended acceptance check or fix | Batch |
|---|---|---|---|---|
|A01|P0 build|ui/ProjectCard.tsx:1, npm run build exits 2|Remove only unused default import while retaining user edits. Type check and build must pass.|01|
|A02|P1 security|package-lock.json, npm audit critical cross-spawn via ESLint, high Vite and other findings|Review Windows exposure immediately. Seek approval for targeted compatible patches, rerun audit and verify full dependency diff. No demonstrated public exposure.|01|
|A03|P1 navigation|config/nav.ts, layout/Navbar, sections/About. Four of five IDs absent, About always selected|Add real About target and header offset. Agree visibility of future destinations, derive current state and verify desktop/mobile jumps.|01|
|A04|P1 conversion|ui/HeroButtons and sections/About. Activate three CTAs with no navigation|Link work actions to Projects. Use only approved contact destination or agree temporary behavior.|01|
|A05|P1 assets|layout/Navbar, public/resume.pdf absent. GET returns HTML|Obtain public PDF or agree temporary link treatment. Check MIME and opening from both menus.|01|
|A06|P1 responsive|layout/Navbar, react-bits/PillNav, src/index.css, tailwind.config.js. At 768 nav overflows by 69px. Menu text overlaps hero visually.|Collapse at a wider breakpoint and ensure opaque fallback beneath blur. Verify 767/768/769 and both themes.|01|
|A07|P1 tooling|eslint.config.js scope, files and locations in TEST_REPORT. 11 errors, 3 warnings|Fix offending types, effects, refs and export boundaries. Retest animations under StrictMode without rule suppression.|01|
|A08|P1 links|constants/projects.ts. MCA and MERN return 404, Streamlit redirects|Confirm visibility and approved URLs, distinguish post from demo. Recheck anonymously.|01 triage, 05 content|
|A09|P2 media|constants/projects.ts, ui/ProjectCard, public/images/projects. Eight fallback IDs|Keep order, avoid requesting absent files, source approved screenshots and test failed decoding.|01 triage, 05 media|
|A10|P2 accessibility|layout/Navbar, sections/About, ui/TechStackMarquee, ui/ProjectCard. Unnamed toggle, no expanded state, div heading, duplicated text, generic links|Name controls, add focus return, Escape, heading, accessible single list and contextual link labels. Keyboard retest.|01–05|
|A11|P2 contrast|src/index.css and hooks/useTheme.tsx. Muted light pair 3.33:1 and storage cast|Improve token contrast, validate preference, handle blocked storage and test first paint.|02|
|A12|P2 motion|App, react-bits/DotGrid, MagicBento, VariableProximity, ui/TechStackMarquee, sections/Projects. Six animations in reduced mode|Add shared motion policy, static fallback, offscreen pause and explicit tween disposal. Profile repeated mount/hover.|02–04|
|A13|P2 search|index.html, src/vercel.json, public. Empty share images, metadata DNS failure, nested rewrite|Verify domain and root. Add approved metadata, crawl files and verify real 404s.|01 verify, 14–15|
|A14|P2 performance|ui/ProjectCard, public/images, package.json. Two eager PNGs exceed 1 MB and router unused|Size and defer previews. Inspect bundle and agree router need before any removal.|05, 14|
|A15|P2 testing|package.json, no test runner|Approve targeted coverage for theme storage, fragments, image failure, optional links and carousel. Add browser checks before release.|01 plan, 14 gate|
|A16|P3 branding|sections/Hero, ui/Badge, ui/AvailabilityBadge, sections/About. Tablet portrait low, role churn and pointer without action|Tune intermediate hero sizing, verify fonts and simplify approved copy.|03–04|
|A17|P2 hygiene|.gitignore only covers local suffix, package.json lacks runtime pin|Agree env exclusions and repeatable Node/npm baseline before secrets or CI.|01, 10|

## Proposed batches

00 baseline → 01 stabilization and advisory triage → 02 shared tokens, spacing, focus and motion policy → 03 navbar and landing → 04 About, skills and services → 05 collection, case studies and media → 06 experience, education and leadership → 07 owner-confirmed coding snapshot → 08 achievements, certifications and research → 09 contact, footer, errors and optional pages.

10 evaluate content service, storage and CMS after public models stabilize → 11 authentication and authorization → 12 draft, preview and content management → 13 media, enquiries and analytics → 14 cross-cutting security, accessibility, SEO and performance validation → 15 regression suite, CI/CD and separately authorized release. Apply relevant checks in each earlier batch too. Stop after each batch.
