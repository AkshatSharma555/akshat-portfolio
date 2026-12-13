# Security, performance and search

## Confirmed dependency findings

npm audit exited 1 with 21 affected package entries. The lockfile marks 19 as development dependencies. These are advisory counts by package, not demonstrated attack paths.

| Severity | Packages |
|---|---|
|Critical|cross-spawn 7.0.6 under ESLint 10.4.0. Windows command handling advisories [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), GHSA-m6qr-m48x-3xhh and GHSA-w3gc-668g-rf8f|
|High|brace-expansion, browserslist, nanoid, postcss, react-router, source-map-js, vite, zod|
|Moderate|@eslint/config-array, @typescript-eslint/{eslint-plugin,parser,type-utils,typescript-estree,utils}, baseline-browser-mapping, eslint, minimatch, postcss-selector-parser, react-router-dom, typescript-eslint|

Only react-router and react-router-dom are on production dependency paths among these entries. No router import or server rendering found. No public exploit established. Prioritize Windows tooling review, avoid untrusted build inputs and keep dev serving on loopback. Review compatible patches and lockfile diff in a separately approved change, rerun audit and checks. No fixes applied.

## Exposure and boundaries

Reviewed tracked app source, HTML and public file references. No obvious embedded credentials, environment reads, raw HTML injection, input forms or custom script loaders found. Project text uses JSX, links are static HTTPS with target blank and noreferrer. No dedicated secret scanner, history review, private asset review or production header verification. .gitignore covers *.local but lacks a general .env exclusion. Before CMS work, validate URL schemes, sanitize any rich content, enforce server-side access and keep private drafts, uploads and credentials outside public assets.

## Rendering and payload

Temporary Vite-only build produced a single JS asset 489.93 kB (163.45 gzip), CSS 40.03 (7.27), HTML 1.83 (0.61). The normal build failed earlier. Public assets add about 1.99 MB including unused variants. Two real project PNGs total 1,096,657 bytes and load before scrolling. Serve sized modern formats, reserve image dimensions, defer below-fold images and inspect SVG payloads. Profile dependencies before splitting.

DotGrid schedules continuous canvas frames and global mouse/click handlers with cancellation and listener cleanup. VariableProximity cancels its loop. MagicBento removes document listeners, spotlight nodes and timeouts. Its particle tweens repeat indefinitely with no obvious explicit kill in particle removal. Inspect retention after repeated hover and unmount. Hero and About repeat multiple transforms. A short headless sample showed uneven frame spacing. No leak, production frame budget or Lighthouse score established.

## Search and deployment

index.html sets lang, viewport, title “Akshat Sharma | Software Engineer”, description, author, keywords, dark theme-color, Open Graph and Twitter fields. Both preview images are empty. No canonical, robots.txt, sitemap or structured profile data. One hero h1, About styled div, Services and Projects h2, cards h3. Client-only initial body. Confirm canonical origin before adding preview artwork, crawl files and structured data. Metadata host codewithakshat.me failed local DNS. Verify Vercel root, SPA rewrite, real missing-file responses, branded 404 and headers before release. No production state inferred.
