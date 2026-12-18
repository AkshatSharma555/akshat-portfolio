# Portfolio design system

## Batch 06 • 18 December 2026

Experience uses the shared heading and shell. A 1 to 2.05 grid puts a vertical selector beside the visible panel. At 920px and below the tabs stack above the panel. Neutral initials, a filled monogram, accent border and chevron identify selection. Retain full names, dates, wrapped contributions and tags. Use roving focus with Up, Down, Home and End. Keep dialog controls at least 44px and preserve document proportions, zoom scrolling and a visible download fallback.

## Batch 05 final • 16 December 2026

Use one ProjectCard with h3 on home and h2 in the gallery. Keep 16:9 media, readable untruncated copy, compact tags and bottom-aligned actions. The electric-blue outline, diagram, status and distinction identify Atlas within the same footprint. Match gallery columns to visible carousel cards at 1 below 640px, 2 from 640px, 3 from 1024px and 4 from 1280px. Use a single grid row with auto-flow columns on home and a wrapping grid only on /projects. Provide keyboard access, labeled actions, visible focus and a measured progress bar. The 05A banner, pair and list are retired.

## Batch 05A • 15 December 2026

Projects uses the shared shell and heading with a full-width, accent-bordered Atlas card, a two-up screenshot pair from 760px and seven ruled rows. Standard records use four columns from 1000px, a thumbnail and aligned text below that and a compact phone layout under 760px. Captions distinguish conceptual artwork. Project actions wrap with 44px minimum heights and visible focus. Keep all descriptions available at every width.

## Batch 04 • 15 December 2026

The landing keeps two compact metrics and a centered four-link desktop nav in a glass pill capped at 66rem. About uses an editorial narrative and academic panel paired with the AS cycle and focus list at 960px and above. Below 700px the focus precedes the cycle in one column. Skills uses one outlined surface with hairline divisions, wrapping badges and one, two and four columns at the base, 640px and 1200px. Service cards have separate surfaces, accent icon tiles and aligned titles in one, two or three columns. The shared heading provides consistent identity while each section uses its own composition.

## Batch 03 • 15 December 2026

The floating glass header caps at 72rem. The shared shell holds a 52/48 content and portrait grid from 768px. Desktop navigation starts at 1024px. Below 768px the portrait appears first, the copy centers and the title flows inline. Below 375px the actions stack. No fixed hero height. Keep the semantic name in one h1, a persistent accent-ink profession, readable 55ch introduction (45ch on phones), 44px profile links, 46–48px CTAs and a three-item definition list. The landing name uses 3.35–6.35rem on the split layout and 2–4rem below 768px. The portrait keeps its intrinsic ratio, with a bottom fade and decorative orbit behind it.

## Shared foundations

Use src/index.css as the value source. Tailwind 3.4 exposes semantic colors through tailwind.config.js. Keep .dark as the dark override and the existing ThemeProvider as preference owner. The application starts dark by default, while :root contains the light values. Use full color utilities with hex tokens. Avoid slash-opacity modifiers on variable-backed hex utilities. Glass uses a separate alpha surface.

| Token | Light | Dark |
|---|---|---|
|--background|#f5f5f7|#09090b|
|--muted|#e9ebf0|#191b21|
|--surface|#ffffff|#111216|
|--foreground|#17181c|#fafafa|
|--secondary|#363d4a|#d6d9e1|
|--muted-foreground|#525c6b|#aeb6c5|
|--accent|#3b82f6|#3b82f6|
|--accent-ink|#134fb7|#87baff|
|--accent-subtle|#e5efff|#142642|
|--action|#1d59ce|#2261d9|
|--action-hover|#1648ab|#1b53c0|
|--on-action|#ffffff|#ffffff|
|--border|#d7dbe3|#2c3039|
|--border-strong|#77808e|#818c9e|
|--focus|#1452bd|#94c5ff|
|--success|#09633d|#6ee7af|
|--warning|#875000|#ffcb74|
|--destructive|#b22234|#ff9aa7|

Use accent for decoration, accent-ink for readable blue and action/on-action for filled controls. Background is the canvas, muted is the secondary surface and surface is the raised panel. Border is decorative. Border-strong identifies secondary controls. Glass uses white or dark ink at 92% over blurred content. Shadow-card is resting depth, shadow-raised is for floating panels and interactive emphasis.

## Layout and type

- Container uses .shell, capped at 78rem with clamp(1.25rem, 6vw, 6rem) gutters. Section requires a fragment id and supplies a focusable section and Container. It accepts contentClassName for grid or flex layout. Default block padding is 3–5rem at 5.5vw. Home uses a viewport-height composition. Keep the native 104px header offset. No global horizontal overflow suppression.
- Use a 4px spacing unit (--space at default root size), 0.8rem control radius, 1.125rem card radius and 999px pills. Art, page, spotlight, navigation and skip layers use 0/10/20/50/60 respectively. Keep local stacking inside the page.
- Local system-ui, Apple and Segoe UI fallbacks. The previous Satoshi reference had no bundled font. No new font assets or requests. One h1, then h2 per section and h3 for cards. Use .type-hero (2.9–7.5rem), .type-display (2.125–4rem), .type-section (2–3.25rem), .type-subhead (1.125–1.625rem), .type-card (1.125–1.375rem). Tight headings use negative tracking. Body is 1rem at 1.6, .description is 1–1.125rem, .support is .9375rem. Paragraph measure is 64ch. .label and .tech-badge use .75rem, .badge uses .6875rem, .meta uses .8125rem.
- Mobile starts in one column. Hero switches at 768px, About and desktop navigation at 1024px. Services use 1/2/3 columns. Projects use snap scrolling with a full mobile card, 360px intermediate cards and three equal desktop cards.

## Components

SectionHeading accepts label, optional number, React title, optional description, divider and display scale. headingLabel adapts existing numbered constants. Keep future content structured. Use Button for actions (primary, secondary or ghost), IconButton with a required accessible label for glyphs. Native disabled and loading block interaction. Keep the label during loading. Use real href links with .btn styles for destinations. Use .inline-action for card links and .empty-state for unavailable media. Badge is the existing rotating role component. Reuse .badge, .tech-badge and .surface-card instead of adding wrappers without behavior. Use clsx for additive classes.

## Accessibility checks

Include a visible keyboard focus ring, a skip link, 44px interaction height and descriptive external actions. Ensure icon meaning is available in names. Keep mobile disclosure focus restoration. Test both themes, keyboard, motion settings and six baseline widths. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) guide checks.

| Flat pair | Light ratio | Dark ratio |
|---|---:|---:|
|foreground on background|16.29|19.06|
|secondary on background|10.03|14.09|
|muted-foreground on background|6.22|9.76|
|muted-foreground on surface|6.77|9.18|
|accent-ink on background|6.82|9.95|
|accent-ink on accent-subtle|6.4|7.58|
|success on background|6.73|12.99|
|warning on background|6.07|13.31|
|destructive on background|6.08|9.88|
|focus on background|6.49|11.07|
|on-action on action|6.23|5.56|
|on-action on action-hover|8.24|6.9|
|border-strong on background|3.66|5.85|

Ratios use relative sRGB luminance. Recheck composites over real images, particle effects, glass and gradients. This table is not a full WCAG certification.
