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

1. Obtain a publishable image without personal data or credentials. Preserve the original PNGs. Prefer 1600 × 900 WebP at 16:9 for new files. Optimize file size and keep key elements away from crop edges. Featured screenshot frames use 2:1 to fit the originals.
2. Place it at the exact path. In the matching record set cover.available to true, confirm file, and update alt to describe the actual visual. Choose screenshot for actual UI, artwork for promotional art, concept for conceptual visualization or architecture for an architecture illustration. Non-screenshots have visible classification. No component edits are needed.
3. Keep unavailable covers false. The component then makes no image request. A failed image uses the same fallback. Atlas retains a labeled SVG diagram. Others use decorative icons beside the project name. The diagram depicts an intended workflow without incident measurements.
4. Update the explicit published-image regression expectation after reviewing a new asset. Rebuild, inspect both themes and narrow layouts and verify network requests, aspect ratio, keyboard access and failure recovery. Update this record in the same batch.
