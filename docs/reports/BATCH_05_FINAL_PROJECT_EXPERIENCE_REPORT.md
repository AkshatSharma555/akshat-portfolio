# Batch 05 final • Project experience

16 December 2026 • Local branch feat/phase-05-complete-project-experience from clean 820dc2b on feat/phase-05a-project-showcase. Local verification only. Owner review pending.

## Design and implementation

The owner rejected the full-width Atlas feature, two large cards and seven editorial rows. The homepage now uses one shared heading, two controls, one horizontal row of ten unique cards, scroll progress and a single View All Projects link. At 1440 × 900 the section bounding box changed from 2,559.02 to 805.59 CSS px in Chrome production preview. That saves 1,753.43 px (68.5%). Four complete cards and the gallery action fit below the navigation at this size.

| Tested widths in CSS px | Home visible / gallery columns | First and final ranges |
| --- | ---: | --- |
| 320, 360, 390 | 1 | 1 → 10 |
| 768 | 2 | 1–2 → 9–10 |
| 1024 | 3 | 1–3 → 8–10 |
| 1280, 1440, 1920 | 4 | 1–4 → 7–10 |

The grid changes at 640, 1024 and 1280. Native horizontal scroll snap supports swipe and trackpads. Buttons and track arrow keys measure the first two card positions, round to the next snap point and clamp to the scrollable distance. ResizeObserver, resize and passive scroll update the percentage and disabled ends from actual dimensions. Instant movement remeasures within the interaction. Scroll updates reuse stable card elements. No auto-advance, duplicate slides or looping animation.

ProjectCard uses 16:9 artwork, compact tags, unclamped descriptions and aligned footers. Atlas retains its approved wording, active status, blue outline, final-year distinction and proposed architecture. Its tags describe focus areas. No completed stack or external Atlas link is claimed. The original two screenshots remain. Eight pending WebP files have stable illustrated fallbacks. Follow the [exact filenames and replacement procedure](../PROJECT_IMAGE_MANIFEST.md).

## Discovery and case studies

View All Projects opens /projects. Search the title, implemented technology or domain and combine with one category. Clear filters restores editorial order. An empty result offers recovery. The URL preserves filter state when using browser history. See the [ordered routes](../PROJECT_CATALOG.md) for all ten /projects/:slug destinations. The gallery and case studies share a lazy module. Each detail page has the project overview, problem, approach, stack or plans, architecture and available features, links and visuals. Navigation covers the gallery and adjacent records. Unknown slugs offer a route back to the gallery.

The [source review](../PROJECT_RESEARCH.md) remains authoritative. No new repositories were mined. All 16 published HTTPS links returned 200 following redirects. MERN LinkedIn returned 404 and stays hidden. No claims about remote workflows or video playback. Await optional approved images, a replacement demonstration, confirmed individual contributions, testing and deployment evidence. MCA Analyzer stays outside the public model.

App keeps Navbar, theme and animation controls mounted. Native same-page fragments and downloads remain intact. Cross-page navigation uses the History API and restores focus, vertical position and carousel offset on return. Deep links use a scoped Vercel SPA rewrite. See [architecture and hosting guidance](../CURRENT_ARCHITECTURE.md). Local Vite preview cannot validate hosted rules. No deployment was performed.

## Validation

| Command | Baseline exit | Final exit |
| --- | ---: | ---: |
| npm.cmd run typecheck | 0 | 0 |
| npm.cmd run lint | 0 | 0 |
| npm.cmd test | 0 (33) | 0 (47) |
| npm.cmd run build | 0 | 0 |
| npm.cmd audit | 1 | 0 |
| npm.cmd audit --omit=dev | 0 | 0 |
| git diff --check | 0 | 0 |

The original 33 regressions remain, with intentional changes for working internal links, tab order and discovered media. Fourteen additional cases exercise ten direct detail routes, controls and progress, combined filters and recovery, cross-route preferences and unknown slugs. A revised scroll mock initially expected 1200 after going from 900 to 600 and back. Corrected the expectation to 900 and checked both immediate percentages. Git issued normal Windows LF/CRLF notices. git diff --exit-code 820dc2b -- public package.json exited 0.

Baseline full audit found a moderate development dependency issue in [semver](https://github.com/advisories/GHSA-rfgr-cjwv-66j6). npm.cmd update semver --ignore-scripts --no-audit --no-fund exited 0. Only the transitive lock entry changed from 6.3.1 to 6.3.2. Both final audits reported zero vulnerabilities.

Chrome 159 local checks used the existing development server at localhost:5173 after npm.cmd run dev -- --host 127.0.0.1 --port 5185 --strictPort returned 1 due to the Vite dev lock. Used npm.cmd run preview -- --host 127.0.0.1 --port 4185 --strictPort for production checks. Tested the widths above in both themes. Verified one row, order, button boundaries, last edge, resizing, arrows, track focus, horizontal wheel, emulated touch swipes in both directions at 390px, pause and reduced motion. Review found overflow from the progress marker and delayed state under rapid instant clicks. Contained its track, stabilized the card elements and remeasured synchronously. Rechecked positions, clipping and overflow.

Verified gallery filters and reset, history restoration of focus, offsets and filters, direct visits and reloads for all ten paths, previous/next links, titles, unknown project recovery, mobile navigation, navbar fragment return and theme continuity. The production resume download completed at 114,785 bytes. No unexpected app request or console errors observed in final checks. Physical touch devices, other engines, screen readers and deployed routing were not tested.

## Production output

| Vite files (kB) | JS | JS gzip | CSS | CSS gzip | Combined gzip |
| --- | ---: | ---: | ---: | ---: | ---: |
| 05A | 472.63 | 160.93 | 33.61 | 8.63 | 169.56 |
| Final entry | 482.22 | 164.56 | 32.85 | 8.62 | 173.18 |
| Deferred ProjectPages | 5.70 | 1.94 | 3.49 | 1.13 | 3.07 |
| Final total | 487.92 | 166.50 | 36.34 | 9.75 | 176.25 |

Entry gzip grew 3.62 kB (2.1%). The shared catalog includes the engineering copy, and the entry includes routing and carousel logic. Gallery and detail views and their CSS load separately. All chunks together add 6.69 kB (3.9%). No new runtime package, threshold adjustment or build warning. Consider splitting long case-study payloads by stable ID if they grow substantially.

## Local evidence and handoff

Reviewed JPEGs outside Git in the ChatGPT Portfolio workspace. The final05- prefix applies to before, desktop, slide, last, light, tablet, mobile, gallery, filter, project-atlas, engiverse, wordautomate and home. The full home overview uses reduced motion to expose all content in a single capture.

Changed the project views and styles, catalog, media discovery, app navigation, tests, Vercel rewrite, transitive lock entry and project documentation. Preserved the portrait, resume, profile, hero, About, skills and Services. No backend or later batch work. Stop for review.
