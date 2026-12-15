# Batch 03 — Premium landing

15 December 2026 · feat/phase-03-premium-landing from approved b1182ce · local review only

## What changed

- **03A** Inspected the previous desktop and mobile presentation in both themes. The former mobile portrait extended below the first screen, and the role cycled. At 1440×900 and 390×844 the technology strip began around y=900 and 941 respectively. After the changes it starts around 792 and 744, with the profile actions and metrics visible above it.
- **03B** Preserved AKSHAT., the glass header, existing fragment targets, theme controls, motion controls and accessible disclosure. Active anchors have a stable pill. Resume is in the desktop tools and inside the mobile menu. Planned links remain filtered.
- **03C–D** Used a two-column desktop hierarchy and a compact portrait-first mobile layout. The original 443×563 image uses explicit dimensions, contain sizing, high fetch priority, a bottom fade and a decorative backdrop. No edits to the original image. The typed profile supplies the approved headline, introduction, location and availability.
- **03E** Retained the existing dark pointer grid, PillNav hover, restrained surname shine and one slow Ambient orbit. TextType and VariableProximity remain available outside the landing render path. Static modes preserve the same content. No new dependencies.
- **03F** Both work actions point to #projects. GitHub, LinkedIn and LeetCode have accessible names and protected new tabs. Email uses the approved mailto destination. The direct resume download is described below.
- **03G** The definition list preserves 700+ DSA Problems, 9.575/10 CGPA and 10+ Projects as text. About references the shared work action and project count without a visual change. No historical coding breakdown appears. The masked 46s marquee retains all 16 technologies, a single accessible list and a wrapping static mode.
- **03H** Preserved 18 regression cases, updated assertions for intentional copy and destination changes, and added five behavior cases. The project list, original image assets, dependencies, providers and unrelated section layouts remain unchanged.

## Resume approval and verification

The owner explicitly approved the exact supplied document for public download and Git. Renamed it to public/documents/Akshat-Sharma-Resume.pdf. Both pages parsed with text and rendered locally. The document was unencrypted. No content was edited. Vite checks its digest at startup and the profile uses the configured base path. A missing asset omits the action. A different file at this path requires new approval and a digest update. A viewer would use View Resume. The Drive fallback was unnecessary and remains inactive.

Preview GET /documents/Akshat-Sharma-Resume.pdf returned HTTP 200 and application/pdf. Chrome completed the keyboard-activated Hero download and the mobile menu download at 114,785 bytes each. Source, built copy and browser-downloaded file matched SHA-256 bd9d49a6c3d9633e3f71ef5c6823bacec3b454eea77eecb18ae8783a5d99fa78. The page does not repeat private document details.

## Verification

| Command | Exit | Result |
|---|---:|---|
| npm.cmd run typecheck | 0 | TypeScript passed |
| npm.cmd run lint | 0 | ESLint passed |
| npm.cmd test | 0 | 23 passed |
| npm.cmd run build | 0 | Vite 8.4.2, 2185 modules |
| npm.cmd audit | 0 | 0 vulnerabilities |
| npm.cmd audit --omit=dev | 0 | 0 vulnerabilities |
| git diff --check | 0 | Clean |

The build printed a plugin timing diagnostic for CSS transformation (1.9s of 3.3s). This is build-time work. No production performance score was measured. No warning limits changed.

| Output in kB | Batch 02 | Batch 03 | Change |
|---|---:|---:|---:|
| JS | 476.97 | 471.68 | −5.29 |
| JS gzip | 161.44 | 160.30 | −1.14 |
| CSS | 29.45 | 30.88 | +1.43 |
| CSS gzip | 6.99 | 7.93 | +0.94 |

New landing rules cover the responsive composition, portrait framing and action states. The combined compressed JS and CSS decreased by 0.20 kB. The public PDF is downloaded on demand.

## Browser evidence

The attempted npm.cmd run dev -- --host 127.0.0.1 --strictPort exited 1 with a development server already active. Reused localhost:5173 without shutting down the existing process. Ran npm.cmd run preview -- --host 127.0.0.1 --strictPort on 4173 and stopped it after QA.

- Headless Chrome 159 on development and production preview, both themes at 320, 360, 390, 768, 1024, 1280 and 1440 CSS pixels. No unexpected page overflow, console exceptions, failed requests or initial layout shift entries in the sampled loads. The portrait loaded at all widths. The animated decoration can extend within the clipped hero without widening the page.
- Production preview retained light mode after reload. Tab exposed the skip link with a visible 3px outline. Enter focused main. The two work links and published navigation reached their targets at a 104px offset with matching active navigation. Mobile Tab reached About and Escape closed the menu and restored toggle focus at 320, 360, 390 and 768.
- All ten project titles matched their approved sequence. Next and previous moved the track from 0 to 1272 and back on desktop and from 0 to 367 and back on mobile. Project data and original images were compared against b1182ce.
- Fine-pointer hover activated the PillNav fill. Dark desktop rendered the canvas. Pause removed the moving track and canvas, resume restored the track. At 1440 and 390 reduced motion showed zero running document animations in the sample, no canvas or moving track and auto fragment scrolling.
- The isolated Chrome profile did not apply its native 200% zoom preference. Verified equivalent 720×450 CSS layout at device scale 2 in both themes without page overflow. Physical device, screen reader, native browser zoom and cross-browser coverage remain open. Validated external profile and email hrefs only. No mail was sent.

## Screenshot handoff and next scope

Local captures remain outside Git. Compare b03-before-{1440,390}-{dark,light}.jpg with b03-final-{width}-{theme}.jpg. Additional b03-final- captures include menu-390, paused-1440, download (focused action) and stack-1440. The download evidence comes from Chrome completion events and file hashing.

Await owner approval. Batch 04 should confirm the About narrative and stats, group verified skills and review the six service descriptions. Retain existing claims until confirmed. No push, merge, deployment or subsequent batch work.
