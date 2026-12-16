# Project image manifest

All files are relative to public/images/projects/. The cover object in src/constants/projects.ts is the single application manifest. These are the exact case-sensitive names.

| Project | File | Current presentation |
|---|---|---|
| Project Atlas | `project-atlas.webp` | Missing file, inline conceptual architecture |
| EngiVerse | `engiverse.png` | Original screenshot, 1920 × 960, 361116 bytes |
| WordAutomate | `wordautomate.png` | Original screenshot, 1920 × 972, 735541 bytes |
| Smart Vault OS | `smart-vault-os.webp` | Missing file, decorative project icon |
| My Estate Portal | `my-estate-portal.webp` | Missing file, decorative project icon |
| AI News Summarizer | `ai-news-summarizer.webp` | Missing file, decorative project icon |
| AI Resume Builder | `ai-resume-builder.webp` | Missing file, decorative project icon |
| WhatsApp Chat Analyzer | `whatsapp-chat-analyzer.webp` | Missing file, decorative project icon |
| MERN Authentication System | `mern-authentication-system.webp` | Missing file, decorative project icon |
| JavaScript Mini-Projects | `javascript-mini-projects.webp` | Missing file, decorative project icon |

## Replacing an image

1. Review ownership, privacy and accuracy. Keep the original PNGs. Prefer 1600 × 900 WebP for the eight pending covers. Keep important content away from the edges. Cards fill a 16:9 frame and detail pages contain the full image.
2. Add the exact filename above under public/images/projects/. Restart the dev server or rebuild with npm.cmd run build. Vite reads PNG and WebP filenames at startup and build time. The shared preview requests only present catalog covers. There is no manual availability flag or individual card change. Only put public files in this directory.
3. In src/constants/projects.ts verify cover.alt and cover.type against the visual. Use screenshot only for real UI, artwork for promotional art, architecture for diagrams and concept for illustrations. The pending files default to architecture for Atlas and concept for the others. Non-screenshot images carry a visible label.
4. Confirm the thumbnail and full image in both themes, on mobile and desktop. Run npm.cmd test and check network requests. Missing media uses the proposed Atlas diagram or project-specific icon art with no fetch. A decode or load failure uses the same frame and leaves navigation available. No new images were supplied for this checkpoint.
