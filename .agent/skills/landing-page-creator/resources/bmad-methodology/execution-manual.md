# Landing Page Execution Manual: Design & Google Stitch Implementation

This manual contains the distilled logic for building **Landing Pages** that "WOW" and convert.

## 1. Visual Asset Integration (NEW)
Before starting the Stitch project:
1. **Identify Assets**: Review the `brief.md` for direct image URLs or paths.
2. **Contextualize with `mcp-stitch`**: When calling `generate_screen_from_text` or `edit_screens`, reference the visual theme discovered during the analysis.
3. **Reference Assets in Prompts**: For example, "Create a hero section using the color palette from [reference1.jpg] and include a placeholder for the [logo.png] provided in the brief."

## 2. Landing Page Solutioning (Phase 3)
**Goal**: Design each section (screen) in Google Stitch.

### Technical aesthetics for Landing Pages:
- **HSL Curated Colors**: Use 3-4 HSL variables.
- **Glassmorphism Foundation**: Premium backdrop-filter, soft shadows.
- **Micro-Animations**: Scroll reveals, button hovers.
- **Mobile-First Prototype**: Designing each section for mobile view first.

### Stitch Integration Workflow:
1. **Initialize Project**: `mcp-stitch:create_project`.
2. **Section Mapping**: Map each sitemap section to a Stitch screen.
3. **Prompt Iteration**: Use specific prompts (e.g., "Add a hero section for my landing page with [Headline] and [CTA button] using [Glassmorphism style]").
4. **Visual Refinement**: Edit screens until they match the premium aesthetic.

## 3. Implementation & Final Code (Phase 4)
Build the final page into a single, high-performance HTML/CSS file.

### Final Readiness Check (Landing Page Standard):
- [ ] Does it meet the vision in the Landing Page Brief?
- [ ] Is it mobile-first and responsive?
- [ ] Is the primary CTA obvious and accessible?
- [ ] Does it use curated, premium colors (no generic defaults)?
- [ ] Are all animations smooth and non-blocking?
- [ ] Have all **Direct Assets** from the brief been included?
