# Landing Page Analysis Manual: Strategic Hook & Archetype Discovery

This manual contains the distilled logic from the **BMAD-METHOD** for **Archetype-Driven Landing Pages**.

## 1. Brief Standardization Protocol
Rewrite messy or raw input into the professional `brief.md` structure. Clean the copy for headlines and benefits to be more persuasive.

## 2. Visual Reference Analysis (NEW)
When the user provides visual references:
1. **Discover Visuals**: Proactively use `list_dir` on the `image-brief/` folder if it exists.
2. **Analyze with `view_file`**: Inspect each discovered image to understand the brand direction.
3. **Categorize as "Asset"**: If it's a specific logo or product photo, tag it for implementation.
4. **Categorize as "Inspiration"**: If it's a layout reference or style guide, extract the visual patterns.
5. **Prompt Generation**: Use these details when prompting **Google Stitch** or `generate_image`.

## 3. Landing Page Archetype Detection
- **Digital Product/SaaS**
- **Company Profile**
- **Restaurant/Boutique**
- **Service/Consultancy**
- **Product Catalog**

## 4. MoSCoW Prioritization Map
- **M (Must Have)**: Mandatory sections in the Sitemap.
- **S (Should Have)**: High-priority, but flexible.
- **C (Could Have)**: "Wow" factors.
- **W (Won't Have)**: Explicit exclusions.

## 5. Inquiry Protocol
**ASK THE USER IF MISSING:**
1. "Which **Landing Page Archetype** fits your goal best?"
2. "What are your **MUST-HAVE** sections?"
3. "Are the visitors coming from a **Cold** or **Hot** source?"
4. "Do you have any **Visual References or Direct Assets** I should use? (I'll check the `image-brief/` folder automatically)."

## 6. Conversion Vision
### Headline Hook: [Strategic value prop]
### Sub-headline: [Archetype-specific benefit]
### Visual Style Guide: [Brief description derived from references in image-brief/]
### Final Outcome: [The visitor action]
