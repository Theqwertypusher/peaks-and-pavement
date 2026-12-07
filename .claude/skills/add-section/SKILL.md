---
name: add-section
description: Add a new section (organism) or component to the landing page. Use when the user asks for a new section, block, component, atom or molecule.
---

# Add a section or component

1. Pick the level. Atom: one element (button, input). Molecule: a few atoms working as one (card, form field). Organism: a full-width Section of the page. Imports only flow atoms → molecules → organisms; a Section never imports another Section.
2. Pick the format. `.astro` unless it needs browser interactivity, then `.tsx`.
3. If it shows client content, add its shape to the schema in `src/lib/site.ts` with real limits (min/max lengths, counts), then add the content to `src/site/content.ts`. The component takes its slice as props; it never imports Site Config.
4. Place it in `src/pages/index.astro` (Sections) and add it to `src/gallery/Gallery.astro`.
5. Only add `client:visible` or `client:idle` where it is used if it truly needs JavaScript.
6. Run the `verify` skill.
