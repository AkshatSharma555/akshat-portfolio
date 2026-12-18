# Credential asset manifest

Reviewed on 18 December 2026. This file records publication decisions. The UI reads only public content and the available credential keys. Keep originals and private review details out of Git.

| Original owner filename | Internship and document | PDF dimensions in points | Redacted public stem |
| --- | --- | --- | --- |
| Akshat Sharma_Certificate (MUQuestionPapers).pdf | MUQuestionPapers.com completion | 792 × 612 | muquestionpapers-redacted |
| Akshat Sharma_Certificate (Leadership Excellence).pdf | MUQuestionPapers.com leadership award | 842.25 × 595.5 | muquestionpapers-award-redacted |
| Alumni internsip certificate.pdf | SIES GST Alumni Portal completion | 842 × 595 | sies-redacted |
| Java Development Internship — Nelumbus Technologies.pdf | Nelumbus Java Developer completion | 596 × 842 | nelumbus-redacted |

Each source has one page. All four were distinct and matched by document content. The leadership document is headed Certificate of Appreciation but explicitly names the leadership award and MUQuestionPapers.com. No separate Nelumbus team appreciation asset was present. The scanned SIES page was reviewed visually. Its end month is January 2026, confirmed by the owner. No unsupported or ambiguous source remains.

## Publication controls

- The owner supplied the PDFs untracked under public/documents. They were moved outside this checkout before any build, with matching SHA-256 before and after. Never stage originals. The existing approved resume is unchanged.
- The public copies omit signatory and contact regions and the reference identifier where applicable. Only privacy-marked derivatives are offered. Original PDFs, signatures, dates, claims and stamps remain untouched in private storage. The public versions are for viewing, not original signed instruments.
- Each public/credentials/ stem above has a .jpg preview and .pdf download. The longest raster dimension is 2,000 pixels. Private pixels were removed from the rendered page before JPEG encoding. Each new PDF contains only that redacted page image at the source page dimensions. No original text layer, hidden objects, annotations, form fields or attachments were copied.
- credential-hashes.json pins all eight reviewed derivatives. Vite checks public documents at startup and build, rejects unexpected or modified documents and exposes only complete pairs to the catalog. A missing pair omits the UI action. A failed image still leaves the safe PDF download. Never put unreviewed documents inside a running server’s public root.
- For replacement, inspect the private original and confirm intent and association. Remove identifying content irreversibly from a separate copy, inspect the complete resulting page and metadata, then update both approved hashes after review. Restart Vite, rebuild and inspect dist, download and failure behavior. Never replace the reference hashes to bypass review.
