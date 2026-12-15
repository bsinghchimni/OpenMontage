# Quality Direction v3 — Graphic-Rich Short Explainers

## Decision
The current v2 render is technically successful but does not meet the visual quality target. Its clean vector diagrams, sparse layouts and repeated flat illustration language read as a presentation rather than a premium short film. Do not treat successful rendering as visual approval.

## New visual target
**Cinematic editorial motion graphics**: image-led, richly layered, tactile and information-dense, while remaining scientifically clear. Think a high-end science documentary condensed into a 60-second motion-design film—not a slide deck.

## Non-negotiable quality bar
1. **More visual beats:** target 12–18 purposeful shots across 60 seconds (roughly 3–5 seconds per beat), with motivated transitions. Avoid holding one composition for 8–12 seconds unless it is a deliberate hero moment.
2. **Layered depth:** foreground, subject, diagram overlays and background move independently. Use parallax, depth cues, occlusion, light/shadow and restrained texture.
3. **Hero visuals:** every concept gets a memorable, specific visual metaphor. Data should feel like material; training should visibly transform a model; inference should feel like a prompt moving through a system and resolving into candidate outputs.
4. **Graphic richness:** combine bespoke illustration, detailed technical diagrams, typographic interventions, visualized data and selective cinematic image plates. No reliance on a few rectangles, circles, bars or generic icons to carry an entire scene.
5. **Motion with purpose:** continuous micro-motion, kinetic transitions, reveals, camera moves and shape transformations. No random floating particles or decorative code rain.
6. **Editorial typography:** bold hierarchy, short labels, carefully timed kinetic words. Keep captions legible and avoid duplicating the full caption as a headline.
7. **Shot variety:** alternate macro close-ups, wide hero compositions, split-screen comparisons, diagram builds and typographic punctuation. Adjacent shots must differ in scale or visual grammar.
8. **Scientific honesty:** distinguish training from inference; do not imply the model understands like a human, and do not present illustrative probability values as real measurements.

## Proposed 60-second visual sequence
- **0–4s — Hook:** a striking macro image of a dense stream of symbols and image fragments converging into a single question; title lands with strong kinetic typography.
- **4–9s — Examples:** rapid editorial montage of language, image, audio and numeric examples. Each is a distinct visual plate, not four equal cards.
- **9–14s — Encoding:** raw examples fragment into patches/tokens and reorganize into a structured representation; use close-up scale changes and clear labels.
- **14–22s — Network:** a large, detailed neural-network architecture fills the frame. Signals travel through layers; weights visibly strengthen/weaken; show an error/correction loop rather than only glowing connections.
- **22–28s — Learning:** repeated passes transform the network's internal connections. Use a before/after comparison and an explicit parameter-update motif.
- **28–34s — Prompt:** a user prompt enters a trained model; camera tracks it into the model rather than using a static box-arrow-box layout.
- **34–40s — Prediction:** candidate tokens emerge, rank and resolve into an output. Keep scores clearly illustrative if shown.
- **40–49s — Applications:** three short, richly illustrated use-case shots (medical research, education, robotics), with distinct art treatments and clear transitions.
- **49–55s — Limits:** a confident-looking answer separates into verified evidence and uncertain prediction; communicate fallibility visually, not only with a question-mark icon.
- **55–60s — Close:** one memorable visual summary and a concise final line.

## Production rules
- Build a shot-level storyboard before coding. Include shot duration, focal subject, composition, camera/motion, transition, caption and scientific purpose.
- Prefer custom high-detail assets and layered compositions over primitive-only vector scenes. Use SVG for diagrams and labels, not as a substitute for all visual content.
- If image plates are used, art-direct them as a coherent visual system: consistent lighting, lens language, palette and subject treatment. Do not use unrelated stock imagery.
- Preserve the approved visual-only delivery: no narration and no music unless explicitly changed.
- Keep all generated assets and renders on the quality feature branch; do not replace the existing main-branch render or publish without approval.
- A technically valid MP4 is only a pipeline pass. Visual review must assess composition, detail, motion, continuity, legibility and shot variety before delivery.

## Review checklist
- Does the opening stop the scroll within two seconds?
- Is there a meaningful visual change every 2–4 seconds?
- Does every shot contain a strong focal subject and supporting detail?
- Are depth, scale, lighting and transitions doing real storytelling work?
- Does the film feel designed as one coherent piece rather than assembled from slides?
- Can a viewer understand the concept with audio muted?
- Are scientific qualifications visible without clutter?
