# Batch 05A — Flagship project showcase

15 December 2026 · feat/phase-05a-project-showcase · approved base 7e10eec

## Delivery

1. Confirmed a clean Batch 04 checkpoint, 28 tests and matching output. Created the requested local branch.
2. Reviewed the project UI, existing PNGs and motion and content rules. Inspected nine owner-specified public GitHub repositories and performed 17 read-only URL checks. See [source evidence and link outcomes](../PROJECT_RESEARCH.md).
3. Separated source-backed capabilities from plans, awards and unresolved questions. No external application code was run. Atlas was researched only from the owner brief.
4. Added the [typed catalog](../PROJECT_CATALOG.md) with the approved order. Project Atlas leads as an active final-year software platform. MCA Analyzer is now a historical reference for the hackathon and absent from the public build.
5. The primary spread pairs product intent and human review with a labeled, inline conceptual architecture. The second row features original EngiVerse and WordAutomate screenshots. The header and #projects target remain intact.
6. Seven compact editorial rows replace the former carousel, exposing all projects without horizontal scrolling, a repeated count or duplicate featured cards. Selected stack tags and accessible destinations belong to each record.
7. The [media manifest](../PROJECT_IMAGE_MANIFEST.md) covers two unchanged PNGs and eight pending WebPs. The SVG and seven icon treatments require no missing-file requests. Failed images have fallback coverage. Sixteen actions are published. The broken LinkedIn video and all unavailable Atlas links remain absent.
8. Added five regression cases and updated intentional changes in existing cases. Project-only application changes. No new dependencies, gallery, routing, backend, deployment or later-batch work.

## Checks

| Command | Before | After | Exit before / after |
|---|---|---|---|
| npm.cmd run typecheck | Pass | Pass | 0 / 0 |
| npm.cmd run lint | Pass | Pass | 0 / 0 |
| npm.cmd test | 28 passed | 33 passed | 0 / 0 |
| npm.cmd run build | Pass | Pass | 0 / 0 |
| npm.cmd audit | 0 vulnerabilities | 0 vulnerabilities | 0 / 0 |
| npm.cmd audit --omit=dev | 0 vulnerabilities | 0 vulnerabilities | 0 / 0 |
| git diff --check | Clean | Clean | 0 / 0 |

During implementation the old carousel prop and optional link assertions caused typecheck exit 2. Revised those tests for the new contract. A new jsdom image-property assertion initially failed (32/33, exit 1). Explicit alt, loading, width and height checks now pass. Chrome also confirmed the loaded image dimensions. The baseline build included a Vite CSS timing diagnostic. Git emitted Windows line-ending notices. No validation settings were changed.

| Asset in kB | Batch 04 | Batch 05A | Change |
|---|---:|---:|---:|
| JS | 465.47 | 472.63 | +7.16 |
| JS gzip | 158.36 | 160.93 | +2.57 |
| CSS | 29.48 | 33.61 | +4.13 |
| CSS gzip | 7.95 | 8.63 | +0.68 |
| Combined gzip | 166.31 | 169.56 | +3.25 |

Compressed JS and CSS grew about 1.95%. The new data, SVG, icon imports and responsive styles are bundled. An isolated catalog excerpt measured 8,868 bytes raw and 3,225 bytes compressed separately, which is illustrative and cannot be added to bundle deltas. No package or warning limit changes. Defer large case-study payloads to route-level loading. The source and output hashes match for each PNG. No Lighthouse measurement.

## Browser QA and limitations

Used Chrome 159 on npm.cmd run dev -- --host 127.0.0.1 --strictPort and npm.cmd run preview -- --host 127.0.0.1 --strictPort. Both were stopped after QA. The checks used 320, 360, 390, 768, 1024, 1280 and 1440 CSS pixels, dark and light. The narrower development checks were repeated after mobile spacing refinements.

- Ten unique titles, correct order, three featured records, two loaded lazy images, seven decorative fallback tiles, one Atlas concept and sixteen protected external links. No unexpected console or network errors, measured text overflow or document overflow. At 768px a development beyond-viewport screenshot sequence shifted the second reading to 56px. The capture-free rerun and production navigation at that width both gave the expected 104px offset.
- Hero fragment navigation reached Projects and active tracking matched. The browser confirmed all 16 hrefs against approved URLs and traversed them in order with visible outlines and at least 44px target height. The original keyboard resume download completed at 114,785 bytes. The ownership sample showed one each of the resume, work action, DSA milestone and CGPA. No MCA entry.
- Hover lifted the diagram core 4px. Pause removed that movement. Resume restored the motion-enabled presentation. Emulated reduced motion kept all ten articles visible with no sampled running animations at 1440, 768 and 390px. The existing site-wide React Bits and motion controls remain in place. No continuous project driver.
- External checks establish URL reachability only. No assurance about logged-in features, video playback, live backend operation, hardware, chat retention or model accuracy. Native zoom, screen readers, cross-browser and physical device testing remain open.

## Review material

Screenshots outside Git include b05-final-1440-dark.jpg, b05-final-1440-light.jpg, b05-final-atlas.jpg, b05-final-engiverse.jpg, b05-final-wordautomate.jpg, b05-final-collection.jpg, b05-final-390-dark.jpg, b05-final-390-light.jpg and b05-final-homepage.jpg.

Await owner review before Batch 05B. Confirm contributions, challenges, test evidence, technical decisions, deployment and case-study permissions. Batch 05C is reserved for approved media, final link verification and visual polish.
