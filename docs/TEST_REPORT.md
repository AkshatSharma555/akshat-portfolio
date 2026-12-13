# Batch 00 checks • 13 December 2026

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
