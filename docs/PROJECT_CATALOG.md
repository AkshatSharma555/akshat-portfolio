# Project catalog • Batch 05A

src/constants/projects.ts is the canonical application model. This table records the approved editorial order at this checkpoint. Keep display order independent of repository dates and popularity.

| Order | Project | Stable ID | Slug | Treatment |
|---:|---|---|---|---|
| 1 | Project Atlas | project-atlas | project-atlas | flagship |
| 2 | EngiVerse | engiverse | engiverse | featured |
| 3 | WordAutomate | wordautomate | wordautomate | featured |
| 4 | Smart Vault OS | smart-vault | smart-vault-os | standard |
| 5 | My Estate Portal | my-estate-portal | my-estate-portal | standard |
| 6 | AI News Summarizer | ai-news-summarizer | ai-news-summarizer | standard |
| 7 | AI Resume Builder | ai-resume-builder | ai-resume-builder | standard |
| 8 | WhatsApp Chat Analyzer | whatsapp-analyzer | whatsapp-chat-analyzer | standard |
| 9 | MERN Authentication System | mern-auth | mern-authentication-system | standard |
| 10 | JavaScript Mini-Projects | js-mini-projects | javascript-mini-projects | standard |

## Content rules

- ProjectType contains ID, slug, order, visibility, title, optional subtitle, category, placement, status, distinction and description. The public selector filters visibility and sorts by owner-defined order. Never store confidential content in client modules, including drafts. A display filter is not a security boundary.
- Atlas is the flagship final-year software platform in active development. Its full title is AI-Powered Cloud Infrastructure Decision Intelligence Platform. Human review is central. Domains are the displayed tags. No integrated stack is verified. Its plannedTechnologies and target architecture describe intended work only. Do not display as delivered capabilities or suggest live monitoring.
- For other projects select up to four implementedTechnologies for the homepage. Keep any technology roadmap separate. Details can hold an overview, problem, solution, features, architecture, challenges, testing, deployment, limitations, achievements and contributions. Only populate supported facts. The optional gallery and cover share the image model.
- Only supply approved HTTPS github, live and video values. Missing or invalid actions disappear. No fake case-study links. See [research evidence](PROJECT_RESEARCH.md) and [image instructions](PROJECT_IMAGE_MANIFEST.md).
- Each project renders once. The homepage has no project count, profile metrics, work CTA or resume action inside Projects. Project-specific technology references explain the individual product.

## Preparation for Batch 05B

Prefer client routing in the existing React/Vite application with /projects and /projects/:slug, lazy-loading the gallery and details. Keep /#projects on the homepage. Resolve only public slugs, provide a clear missing-page state and support back/forward navigation, section return, title and focus management. Confirm any dependency before installation. For direct visits and refreshes configure Vercel rewrites scoped to gallery and detail paths to serve the SPA entry while leaving static files and APIs alone. Check cleanUrls before choosing /index.html or /. See [Vercel’s Vite guide](https://vercel.com/docs/frameworks/frontend/vite). Verify in an approved preview before deployment. No routes or hosting settings were added here.

Request per-project responsibility, tradeoffs, reproducible testing, deployment notes, evidence of outcomes and publication rights. Separate large future detail payloads from homepage assets. Keep the same stable IDs and source records.
