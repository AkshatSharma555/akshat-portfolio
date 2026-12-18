# Verification history

## Batch 06 credential correction • 18 December 2026

Following the credential correction, typecheck, lint, all 54 regression tests, production build, both npm audits and Git whitespace checks exited 0. An initial failed-preview test caught a non-bubbling PDF error and the revised capture handler passed the rerun. Chrome verified all four native previews, zoom, fit, Escape, focus return and PDF downloads. Downloaded files, staged files and production files matched the retained originals. Browsers without inline PDF support can open the original separately or download it. No deployment.

## Batch 06 • 18 December 2026

The 47-test baseline passed on 06ef012. Final typecheck, lint, 54 tests, production build, both audits and whitespace checks exited 0. Chrome covered eight widths in both themes, including real native dialog behavior, emulated touch and all four downloads. See [the Batch 06 evidence](reports/BATCH_06_PROFESSIONAL_EXPERIENCE_REPORT.md) for timings, privacy review, intermediate failures and remaining limits.

## Batch 05 final • 16 December 2026

From 820dc2b, all 33 tests passed. The final 47 tests, TypeScript, ESLint, production build, both audits and whitespace checks exited 0 after addressing the newly reported transitive semver advisory. See [the final report](reports/BATCH_05_FINAL_PROJECT_EXPERIENCE_REPORT.md) for commands, intermediate issues, Chrome measurements and coverage.

## Batch 05A • 15 December 2026

At clean 7e10eec the 28 regression tests passed. Final typecheck, lint, 33 tests, build, full and production audits and diff checks exited 0. New cases exercise exact ordering, featured count, exclusion of MCA, Atlas status and planned technologies, image loading, safe actions, keyboard order and anti-repetition. See [05A measurements, intermediate issues and Chrome review](reports/BATCH_05A_PROJECT_SHOWCASE_REPORT.md).

## Batch 04 • 15 December 2026

The clean fa3d3a1 baseline passed 23 tests. The final run passed 28. The obsolete About work CTA case was retired, other affected assertions were updated, and six new tests cover About exclusions, focus and cycle order, numbering and IDs, keyboard Skills navigation, the full taxonomy and service outcomes. Typecheck, lint, build, full and production-only audits and whitespace checks exited 0. See [Batch 04 evidence](reports/BATCH_04_ABOUT_SKILLS_SERVICES_REPORT.md) for measurements and limitations.

## Batch 03 • 15 December 2026

From b1182ce on feat/phase-03-premium-landing, npm.cmd run typecheck, npm.cmd run lint, npm.cmd test (23/23), npm.cmd run build, npm.cmd audit, npm.cmd audit --omit=dev and git diff --check each exited 0. Both audits reported zero vulnerabilities. Five additional tests cover identity and milestones, safe public profiles and email, the three resume links, viewer behavior and accessible marquee copies. Existing coverage includes both work links, absent resume, reduced motion, keyboard menu behavior and theme persistence.

Chrome 159 checked seven widths in both themes on development and preview. The preview download matched the approved original by SHA-256. See [commands, browser evidence, limitations and bundle comparison](reports/BATCH_03_PREMIUM_LANDING_REPORT.md).

## Batch 02 • 13 December 2026

Verified clean fix/phase-01-stabilization at 61e5aff before branching. Baseline npm.cmd run typecheck, npm.cmd run lint, npm.cmd test (13), npm.cmd run build, npm.cmd audit, npm.cmd audit --omit=dev and git diff --check each exited 0.

| Final command | Exit | Result |
|---|---:|---|
|npm.cmd run typecheck|0|No errors|
|npm.cmd run lint|0|No errors or warnings|
|npm.cmd test|0|18 passed, 0 failed in 7.98s|
|npm.cmd run build|0|2185 modules, 1.81s Vite bundling|
|npm.cmd audit|0|0 findings|
|npm.cmd audit --omit=dev|0|0 findings|
|git diff --check|0|No whitespace errors|

Preserved the original 13 cases. Added disabled/busy/keyboard action variants, optional headings, keyboard skip and three h2 elements, static reduced motion and the pause/list/theme interaction. An intermediate Fast Refresh error was corrected by moving the label parser out of the component file. One initial new assertion counted React in project tags as well as the stack. Scoped it to the stack.

### Chrome 159 • production preview

npm.cmd run dev -- --host 127.0.0.1 --strictPort returned 1 because the checkout was already served on localhost:5173. Reused that process for development QA and left it running. It cached old Tailwind utilities. Moving important stacking and panel rules to the CSS component layer restored the nav above content (z-index 50 vs 10). A fresh npm.cmd run preview -- --host 127.0.0.1 --strictPort served dist on 4173. Temporary previews stopped via Ctrl+C (exit 1). Isolated headless Chrome, DPR 1, touch emulation below 1024px. Screenshots outside Git in the chat workspace. Both themes produced these CSS-pixel measurements.

| Viewport | Document scroll width | Nav overflow | Left edge of h1 and all h2 | Next / Previous scrollLeft |
|---|---:|---:|---:|---|
|360×844|360|0|22|341 / 0|
|390×844|390|0|23|367 / 0|
|768×1024|753|0|46|384 / 0|
|1024×900|1009|0|61|910 / 0|
|1280×900|1265|0|77|Not sampled|
|1440×900|1425|0|89|1272 / 0|

No document overflow. The decorative orbit deliberately extends past the hero shell and clips within its section. No overflow measured in other section shells. Compared Batch 01 desktop, tablet and mobile screenshots. At 768 the revised hero leaves room for the technology strip. The full project text can make cards taller at intermediate widths.

- Light persisted after reload. Tab exposed the skip link with a 3px outline. Enter moved focus to main. About, Services and both work links reached expected targets with 104px offset and active navigation. The narrow menu supported Tab, Escape, focus return and selection. All ten project titles matched original order and sampled action heights were at least 44px.
- Desktop pointer input exercised the dark canvas. Hovering Services created eight particles and a visible spotlight. At 1440 and 390 pause removed the moving track and canvas. Live reduced-motion emulation showed zero browser animations, automatic scrolling and three visible section headings. Reduced-motion reload at 360 also showed zero animations. No captured console warnings/errors, exceptions or failed local requests.
- See [contrast samples](DESIGN_SYSTEM.md) and [bundle sizes](reports/BATCH_02_DESIGN_SYSTEM_REPORT.md). No Lighthouse, physical-device, other browser engine, screen-reader, sustained frame-rate or full conformance claims.

## Historical results

## Batch 01 • 13 December 2026

| Command | Before | Final exit and result |
|---|---|---|
|npm.cmd run typecheck (tsc -b --force)|2 via local compiler|0|
|npm.cmd run build|2, TS6133 reproduced|0, 2177 modules in 2.33 s|
|npm.cmd run lint|1, 11 errors and 3 warnings reproduced|0, zero diagnostics|
|npm.cmd test|No suite|0, 13 passed, 0 failed, 9.05 s|
|npm.cmd audit --include=dev --json --fetch-retries=1|1, 21|0, zero findings|
|npm.cmd audit --omit=dev --json --fetch-retries=1|1, two|0, zero findings|
|git diff --check|One new trailing space during implementation|0 after cleanup|

Vitest runs src/portfolio.test.tsx in jsdom. Covers application rendering, portrait and order, theme toggle and remount, invalid and denied storage, link targets, both project CTAs, menu keyboard and selection, absence of resume/contact actions, accessible optional external links, absent and broken images and retired metadata. First attempt failed in setup on Node's incomplete storage object. Bound the jsdom Storage implementation and reran successfully. Stubbed matchMedia, IntersectionObserver and canvas context in unit tests only.

### Real browser regression

Chrome 159.0.8154.58 headless via isolated debugging pipe. npm.cmd run dev -- --host 127.0.0.1 --strictPort for development smoke (1440, 390 and 768). npm.cmd run preview -- --host 127.0.0.1 --strictPort for production on port 4173. Both stopped intentionally with Ctrl+C (exit 1). Production measurements in CSS pixels were identical across dark and light, DPR 1.

| Viewport | Document scroll width | Nav scroll / client |
|---|---:|---|
|1440×900|1425|1150 / 1150|
|1280×900|1265|1150 / 1150|
|768×1024|753|687 / 687|
|390×844|390|356 / 356|
|360×844|360|326 / 326|

- Light persisted through reload. Tab and Enter activated About. Services, both work actions and mobile Projects reached matching fragments at 104px from the top with accurate current location. Across all three narrow widths, Tab reached About, Escape restored the toggle and selection closed the panel. Mobile list backgrounds computed opaque in both themes. Reduced-motion emulation gave auto scroll behavior for document and carousel.
- Next and Previous moved 0 → 1257 → 0 at 1440 and 0 → 356 → 0 at 390. All ten titles in order. Image requests in these samples included the portrait and two real project images only. No PDF anchor. No captured runtime exceptions, console warnings/errors, failed requests or HTTP errors during final local smoke.
- Compared screenshots with Batch 00. Original portrait and orbit styling remain. Tablet navigation no longer clips. Tablet portrait placement and light secondary contrast remain design work. Images stored separately in the chat workspace. No physical device, other engine, screen reader, full accessibility scan, memory benchmark or Lighthouse claims.

## Historical Batch 00

Windows 10.0.19045, Git 2.52.0.windows.1, Node v25.2.1, npm 11.20.0. Existing node_modules used. Scripts inspected first. No package installation or audit fix. Main f355df0 (2026-08-06) with unstaged Projects and ProjectCard changes.

| PowerShell command | Exit | Observation |
|---|---|---|
|npm.cmd ls --depth=0|Version inventory|Installed top-level versions recorded in architecture. Individual exit not separately captured.|
|.\node_modules\.bin\tsc.cmd -b --force|2|ProjectCard.tsx 1:8 TS6133 unused React default import|
|npm.cmd run build|2|tsc -b && vite build stopped on the same error|
|npm.cmd run lint|1|eslint . produced 11 errors and 3 warnings|
|npm.cmd audit|1|12 moderate, 8 high, 1 critical. See risk review. npm.cmd audit --json --fetch-retries=0 and npm.cmd ls cross-spawn supplemented attribution.|
|Tests|N/A|No test script, test files or configured runner. None executed.|
|npm.cmd run dev -- --host 127.0.0.1 --strictPort|1 on intentional Ctrl+C|Vite ready at 127.0.0.1:5173 in 3048 ms. Served Chrome checks. Stopped after QA.|
|.\node_modules\.bin\vite.cmd build --outDir $out|0|Diagnostic only. $out was a fresh OS temp directory named ak-bundle-e8494dcc-f058-42c1-80bf-dcffa0a889f3. 2176 modules in 6.49 s. Existing dist not used.|

Dev and standalone bundling warned caniuse-lite data was seven months old. Vite noted external output would not be emptied and plugin timing shares of 37% CSS, 27% build-html, 22% resolve.

### ESLint detail

- no-empty-object-type in layout/Container and Section 3:11.
- no-explicit-any in react-bits/DotGrid 8:35, 10:26, 10:40 and ui/hero-visuals/HeroVisual 28:98, 98:66. DotGrid 183:7 no-unused-expressions.
- react-hooks/refs in TextType 164:5 and VariableProximity 167:18. react-refresh/only-export-components in hooks/useTheme.tsx 36:17.
- exhaustive-deps warnings in MagicBento 139:6 (unnecessary glowColor), ShinyText 91:6 (missing progress), TextType 143:6 (missing getRandomSpeed).

### Browser evidence

Isolated headless Chrome 159.0.8154.58 via Node and Chrome debugging pipe on local dev. Both QA runs exited 0. DOM activations, Tab input, pointer movement, screenshots and network events. CSS pixel emulation at DPR 1. Both themes captured at each size. Screenshots stored outside Git in the chat workspace.

| Viewport | Document scroll width | Observed |
|---|---|---|
|1440×900|1425|Balanced split hero, three desktop cards|
|1280×900|1265|Both themes fit, dark pointer sample|
|768×1024|753|Nav contents 756 inside 687 px, Resume clipped, portrait low|
|390×844|390|Stacked CTAs, panel opens, text shows through, Projects reached|
|360×844|360|Stacked CTAs, portrait below fold, no page overflow|

- Light survived reload, toggles switched canvas count between one dark and zero light. No page-wide horizontal overflow. Short initial non-input shift sums stayed below 0.01 per sample. No full-session CLS measurement.
- Tab reached logo, About, Skills, Projects, Experience, Contact, toggle, Resume and View Projects in order. About changed fragment with scrollY still zero. Only Projects had a matching ID. Activating all three main CTA buttons left hash empty and scroll at zero.
- Desktop and mobile Projects jumps worked. Next/Previous moved 0 → 1257 → 0 at 1440 and 0 → 356 → 0 at 390. At 1280 the end disabled Next at 2560. Service hover showed particles. Six browser animations remained after emulating reduced motion at 360. Dark hero sample at 1280 yielded 62 animation-frame timestamps over 2.50 seconds with a 100.5 ms maximum gap. Headless dev timing is hardware and load dependent.
- No captured console warnings/errors, uncaught exceptions, failed transports or HTTP 4xx/5xx on local page loads. Eight missing PNGs returned 200 with 1995-byte bodies. Smart Vault spot-check returned text/html. Fallback rendered. Resume also returned 200 text/html.
- Public links checked using curl.exe -sSL -o NUL -w "%{http_code} %{url_effective}\\n" --max-time 15 --proto '=https' $_ for unique project and metadata URLs. See [matrix](CONTENT_INVENTORY.md). HTTP 404 is a completed transfer. Metadata DNS exit 6. Streamlit exit 28, retry with 40-second limit exit 47 after 50 redirects.
- Unverified areas include physical touch, other engines, complete keyboard and screen reader journeys, automated accessibility scans, sustained motion and memory profiling, media playback, demo functionality and production deployment. No Lighthouse run.
