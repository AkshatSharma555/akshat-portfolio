# Batch 06 • Professional experience and internship credentials

## Credential correction after 9d63c33

The owner approved public use of the exact four original PDFs, including all text, signatures and stamps. This supersedes the earlier redaction decision only for those documents. The viewer, new-tab link and download share one URL per credential. All written experience descriptions remain unchanged. The hash allowlist now covers the originals. Eight derivative files were removed.

Following the credential correction, typecheck, lint, all 54 regression tests, production build, both npm audits and Git whitespace checks exited 0. An initial failed-preview test caught a non-bubbling PDF error and the revised capture handler passed the rerun. Chrome verified all four native previews, zoom, fit, Escape, focus return and PDF downloads. Downloaded files, staged files and production files matched the retained originals. Browsers without inline PDF support can open the original separately or download it. No deployment.

## Historical delivery at 9d63c33

The measurements, screenshots and derivative policy below describe the original checkpoint before the owner approved this correction. See [the current credential manifest](../CREDENTIAL_ASSET_MANIFEST.md).

18 December 2026 • Local branch feat/phase-06-professional-experience from approved 06ef012 on feat/phase-05-complete-project-experience. The only initial changes were four owner-supplied untracked PDFs.

## Scope and design

Experience follows Projects at /#experience. The [typed internship catalog](../EXPERIENCE_CATALOG.md) contains exactly three completed engagements. MUQuestionPapers.com opens first, followed by SIES GST and Nelumbus Technologies LLP. Project Lead is a responsibility in addition to the engineering internship. The leadership award is attached only to that role. The SIES certificate and owner confirmation establish July 2025 through January 2026. DocAI and the Alumni Portal remain work context. No education, virtual internship or additional public projects were added.

The left selector uses text monograms, names, roles and dates. On wide screens it occupies about a third of the shell. Below 921px it stacks above the active panel to keep all three choices within reach. The vertical tab list has one tab stop, Up and Down with wrapping, Home and End. The active panel has a role heading, context, metadata, summary, contributions, technologies and relevant actions. A limited minimum section height on desktop helps keep the selector anchored when content changes. No fixed panel height or clipped contributions. The shared heading reveal, DotGrid and PillNav remain in place. A small CSS entrance observes pause and reduced motion.

## Credentials

See [the asset and review manifest](../CREDENTIAL_ASSET_MANIFEST.md) for all four originals and public derivatives. Private originals were moved before baseline build and verified unchanged. Four redacted PDF downloads have matching JPEG previews. The viewer uses a native modal with focus restoration, Escape, zoom, scrolling, fit and download. Image preview avoids mobile PDF embedding limitations. Neither the viewer nor the credential images are requested by the initial page. The PDF is requested on download. No separate Nelumbus appreciation document was present.

Local review covered rendered pages and file structure. One scanned page required visual inspection. In both public and dist, all eight reviewed hashes matched, with only the existing approved resume and the four expected PDFs. No original hash or source filename matched an output file. Each redacted PDF has a single page and one image, empty author, no extractable text, fields, links or attachments. The first comparison through a PDF library’s decoded image helper differed. The direct PDF image stream matched the approved JPEG byte for byte in all four documents. No original PDFs, personal signatory details or private review materials were staged.

## Checks

| Command | Clean code baseline exit | Final exit |
| --- | ---: | ---: |
| npm.cmd run typecheck | 0 | 0 |
| npm.cmd run lint | 0 | 0 |
| npm.cmd test | 0 (47) | 0 (54) |
| npm.cmd run build | 0 | 0 |
| npm.cmd audit | 0 | 0 |
| npm.cmd audit --omit=dev | 0 | 0 |
| git diff --check | 0 | 0 |

Both audits reported zero vulnerabilities. The 47 previous regressions remain with the published navigation, heading count and order expectations updated. Seven cases add catalog, tab behavior, missing actions, all four dialog mappings, preview failure and two cross-route returns. The first new test run caught a heading capitalization mismatch, fixed in content. An intermediate run exceeded the unchanged five-second timeout on the existing project keyboard test. A full rerun without concurrent browser QA passed 54/54. Git reported LF/CRLF notices on Windows. The first staged check interpreted ASCII-encoded PDF cross-reference entries as text. A scoped .gitattributes binary rule protects the PDF bytes during checkout. Rechecked staged hashes against the review manifest.

## Production bundle

| Entry (kB) | JS | JS gzip | CSS | CSS gzip | Combined gzip |
| --- | ---: | ---: | ---: | ---: | ---: |
| Batch 05 | 482.22 | 164.56 | 32.85 | 8.62 | 173.18 |
| Batch 06 | 489.84 | 166.96 | 36.80 | 9.36 | 176.32 |

Initial compressed growth is 3.14 kB (1.8%) for the typed catalog, selector and styling. The viewer adds 0.96 kB JS and 0.58 kB CSS gzip on demand. Static credentials remain separate. The existing lazy project page contributes 3.07 kB gzip when needed. No dependency, package lock, framework or warning threshold changes.

## Browser review

Local Chrome 159 on the existing dev server at localhost:5173 and Vite preview at 127.0.0.1:4186. Preview command was npm.cmd run preview -- --host 127.0.0.1 --port 4186 --strictPort. Tested 320, 360, 390, 768, 1024, 1280, 1440 and 1920 CSS px in dark and light themes. The final production section measured 796px at 1440 × 900 for all three selections. At 390 × 844 the MUQuestionPapers default measured 1,267.73px, SIES 1,184.80px and Nelumbus 1,222.13px.

- Verified default and switched content, one active panel, wrapping, control and dialog bounds, contained image proportions, keyboard selection, active fragment at the fixed-header offset, touch selection, Escape, close, zoom and focus return. No unexpected console failures, overflow or failed local requests. Blocking one image deliberately in development displayed the safe PDF fallback.
- Verified no initial credential requests. All four redacted PDF downloads and the unchanged resume had PDF headers. Verified theme continuity, paused and reduced-motion details, ten carousel cards, Next and progress, the gallery, and Experience return from gallery, mobile menu and EngiVerse detail.
- Reviewed local screenshots outside Git under the batch06- prefix. Desktop, light, muquestionpapers, sies, nelumbus, certificate, award, sies-certificate, nelumbus-certificate, mobile, mobile-viewer and home are JPEG captures. The full-page overview uses reduced motion.
- Limitations include emulated touch, no hardware device or screen-reader review, no testing in other engines and no deployment. The redacted copies preserve the professional content but cannot be used to verify original signatures. Request an approved separate appreciation asset only if that action is wanted.

All work is local. Review the four public derivatives and the experience layout before release. No push, merge, deployment or Batch 07 work.
