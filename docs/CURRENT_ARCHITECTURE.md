# Current architecture

## Batch 06 • 18 December 2026

App mounts Experience after Projects. The shared navigation config includes #experience. The end-of-page active link follows the last published item. The catalog in src/constants/experience.ts selects complete credentials using Vite’s CREDENTIALS definition. The build reads credential-hashes.json to verify public assets independently of the public content. See [media controls](CREDENTIAL_ASSET_MANIFEST.md). The selected entry loads CredentialViewer and its CSS only when requested. The native modal embeds the same owner-approved PDF used by its open and download links. A separate tab or download is available without an inline viewer.

## Batch 05 final • 16 December 2026

The public catalog feeds a single horizontal Projects row, a lazy /projects grid and one ProjectDetail template at /projects/:slug. App retains the theme provider, motion state, navigation and DotGrid across route changes. usePage handles same-origin path changes and popstate. PagePosition runs after Suspense resolves to restore scroll, track position and focus. Within a page, anchors, downloads and modified clicks use browser behavior. Gallery filters use q and category in the current URL. The page module sets and restores document titles.

Vite handles local SPA fallback. vercel.json rewrites /projects/:path* to /index.html for direct entry, following [Vercel’s Vite guide](https://vercel.com/docs/frameworks/frontend/vite) and [rewrite syntax](https://vercel.com/docs/rewrites). No hosting change was applied. Unknown slugs get a branded client-side missing page. This is not an HTTP 404. See [catalog](PROJECT_CATALOG.md) and [media](PROJECT_IMAGE_MANIFEST.md).

## Batch 05A • 15 December 2026

src/constants/projects.ts defines ProjectType, ProjectImage and the explicitly ordered public selector. Projects renders one ProjectCard per record. Card presentation follows featured designation. AtlasArchitecture supplies the conceptual fallback. Other missing media use icon artwork. projects.css owns the responsive grid and motion. No new routes or libraries. Follow [catalog and routing guidance](PROJECT_CATALOG.md).

## Batch 04 • 15 December 2026

App mounts Skills between About and Services. src/config/nav.ts exposes the matching fragment. Shared Section and SectionHeading preserve offset, focus and hierarchy. src/constants/profile.ts owns heroMetrics and the approved download configuration. about.ts owns the academic record, journey, focus and process. skills.ts exports stable category IDs, names and items. The marquee selects catalog items via a typed icon lookup. Services maps the stable service IDs to icons and passes presentation-ready cards to MagicBento. See [content architecture](CONTENT_ARCHITECTURE.md).

## Batch 03 • 15 December 2026

The typed profile and metrics in src/constants/profile.ts feed Navbar, Hero, HeroButtons, HeroPortrait and the existing About work link and project statistic. src/config/nav.ts filters planned destinations. Hero imports landing.css for the landing composition, floating header and marquee. TechStackMarquee retains the existing icon list and gives only one copy to assistive technology.

Vite checks the owner-approved PDF at configuration load and defines import.meta.env.PUBLIC_RESUME as a relative path or null. The profile resolves public assets against BASE_URL. ResumeLink accepts a download, a separately verified viewer or no destination. The last case renders nothing. A changed file at the approved path stops configuration until explicitly reviewed. Restart Vite after asset changes. Every file under public/ can ship, so keep unapproved material outside that directory.

## Batch 02 • design integration

App supplies the pause context, skip link and main landmark. useMotion.ts owns live media subscription, static-mode and shared reveal conventions. No package changes. Section wraps Container, while SectionHeading and utils/headingLabel adapt existing data. Native CTA links share button classes. Button and IconButton handle actions. Ambient controls decorative Framer loops. Follow [tokens and layout](DESIGN_SYSTEM.md), [motion](MOTION_SYSTEM.md) and [React Bits guidance](REACT_BITS_STRATEGY.md). Continue with the same ThemeProvider and content models.

## Previous checkpoints

## Batch 01 • current implementation

React 19.2.6, TS 6.0.3, Vite 8.4.2, Tailwind 3.4.19, PostCSS 8.5.35, ESLint 10.17.0 and typescript-eslint 8.75.0. Same npm SPA. React Router DOM removed after a repository search found no app usage. Use native fragments, config/nav.ts and scroll tracking. Navbar switches at 1024px. The mobile links form a nonmodal disclosure.

ThemeProvider.tsx owns state and layout synchronization. useTheme.ts exports the context, hook and type. A small guarded head script selects light before rendering. Invalid or unreadable storage defaults to dark. Project thumbnails are optional. No host configuration required. Use npm run typecheck and npm test alongside lint and build. See [test report](TEST_REPORT.md).

## Historical Batch 00

npm package-lock.json, private ESM package 0.0.0. Installed versions from npm ls --depth=0 follow.

| Layer | Implementation |
|---|---|
|Client|React and React DOM 19.2.6. Vite 8.0.14 with @vitejs/plugin-react 6.0.2. No Next.js, SSR or router mounted. react-router-dom 7.15.1 is installed but unreferenced.|
|Compiler|TypeScript 6.0.3. Root references app (src, DOM, react-jsx) and node (vite.config.ts). Both ES2023, ESNext, bundler, noEmit, skipLibCheck, verbatimModuleSyntax, noUnusedLocals/Parameters, erasableSyntaxOnly and noFallthroughCasesInSwitch. No explicit strict field. Build info under node_modules/.tmp.|
|Styles|Tailwind 3.4.19 class mode scans index and src. PostCSS 8.5.15 and Autoprefixer 10.5.0. Six CSS variables, navy shadows and shimmer. clsx 2.1.1 and tailwind-merge 3.6.0 support utils/cn.|
|Interaction|framer-motion 12.40.0, GSAP 3.15.0 including InertiaPlugin, CSS and native scroll snapping. No Lenis or other smooth scroll library found. Document uses ordinary fragments.|
|Icons and checks|lucide-react 1.17.0, react-icons 5.6.0. ESLint 10.4.0 flat TS/TSX rules with typescript-eslint 8.60.0, hooks and refresh. dist ignored.|

index.html → src/main.tsx → StrictMode → ThemeProvider → App. The provider in hooks/useTheme.tsx casts localStorage.theme or defaults dark, then updates the html class and storage in an effect. HTML starts dark. A light-mode flash or storage exception is possible. No system preference or storage validation.

App mounts a fixed dark-only DotGrid, layout/Navbar and main containing sections/Hero, ui/TechStackMarquee, sections/About, Services and Projects. See the feature inventory for children. Public files use root-relative paths. config/nav.ts supplies fragments. constants supplies about, services and projects. Only Projects defines a section ID. Layout wrappers Container and Section, utils/animations and SpotlightCard appear unused by this page. Review before removal.

No required client environment variables, backend, auth, analytics SDK, form, API calls or database found. External integrations are outbound links. src/vercel.json contains a catch-all index rewrite. No root Vercel config found. Verify project root, build command, output and domain in hosting settings before relying on this rewrite. No hosting changes made.
