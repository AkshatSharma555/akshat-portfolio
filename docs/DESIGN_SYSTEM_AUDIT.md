# Design review

## Batch 02 review • 13 December 2026

[Design system](DESIGN_SYSTEM.md) supersedes the baseline palette and component guidance. Light supporting copy improved from 3.33:1 to 6.22:1 on the page. Default white-on-blue action contrast is 6.23:1 light and 5.56:1 dark. Browser-computed foreground, supporting copy, controls, tech chips and surface values were sampled at 1440px. Flat token measurements do not certify every composite state.

The original portrait, orbital effects, numbered sections, marquee, engineering diagram and blue cues remain. All four section headings now share their left edge. Services and Projects share the heading and divider. The tablet hero height is capped relative to width. About is a semantic h2. Project cards show complete descriptions and stable image frames. The skip link, motion control and keyboard-accessible navigation are present. Continue physical-device, zoom, screen reader and sustained performance work before release.

## Historical Batch 00

Preserve the uppercase name, blue portrait, compact floating header, restrained borders, numbered sections and modular cards. The desktop hierarchy reads clearly. The largest improvements come from working destinations, readable secondary text and less competing motion.

| Surface | Observation and direction | Owner input |
|---|---|---|
|Shell|PillNav hover and compact logo work well. At 768px Resume clips. The nav computes transparent in both themes and hero text shows through the mobile menu. Use alpha-compatible surface tokens, collapse earlier, indicate the actual section and match hover with focus. Label the menu, expose expanded state and support Escape with focus return.|Confirm visible destinations and resume.|
|Hero|Portrait, orbital geometry and name make a recognizable signature. At 768px the face falls well below the text with empty orbit space. At 360/390 buttons stack and the portrait continues below the fold. Adjust intermediate layout, fit actions and reserve badge space. Keep ShinyText subtle, provide a stable role alongside TextType and test VariableProximity with a real variable font. Satoshi is named without a bundled face. The availability cursor implies a click.|Confirm role, primary action, wording and availability.|
|Marquee|Consistent pills bridge sections. Duplicate labels are exposed twice and hover pause excludes touch and keyboard. Keep one accessible list, hide visual copies and offer pause or static wrapping. Avoid another animation engine.|Verify technology list and priority.|
|About|Blue emphasis and the orbit diagram reinforce the hero. Headline is a div, CTA inert and continuous rotation competes with the stats. Use h2, link to work, keep a static workflow at narrow widths and simplify parallax. A single shared reveal is enough.|Substantiate stats and confirm biography.|
|Services|Balanced three-by-two desktop grid with a visible localized hover response. Light descriptions are faint and the divider-to-grid gap is large. Keep MagicBento, reduce particles and spacing, keep information independent of hover and verify mobile stacking. Static cards need no fake button behavior.|Confirm service mix and specific examples.|
|Projects|Three aligned desktop cards and single-card mobile focus. The visible fallback prevents broken icons but raw IDs dominate eight previews. Title and body clamps, four visible tags and repeated generic links hide detail. Add descriptive accessible link names, real previews and case-study access. Avoid stacking SpotlightCard over existing effects.|Verify media rights, missing assets, links and case studies.|

## Parity and motion

Light background #f5f5f7, foreground #1d1d1f, accent #0066cc. Dark #09090b, #fafafa and #3b82f6. Light muted #86868b against the light background calculates to 3.33:1, below the [WCAG normal text target](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Check actual card, badge, focus and hover pairs independently. Several components bypass accent tokens with fixed blue, white or zinc shades. Normalize spacing around shared container widths and section offsets.

Keep dark DotGrid optional. Under reduced motion provide static copy, no orbit, particles or marquee, immediate scroll and visible content. Use one owner per animated property. Pause offscreen loops and measure before adding effects.
