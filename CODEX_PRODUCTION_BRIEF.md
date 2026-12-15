# Codex production brief — Inside the Machine

## Mission

Rebuild the visual language of `projects/ai-works-explainer` into a short, cinematic science-documentary film about how modern AI models work. The current output still reads as a presentation: static photographic plates, callouts, and flat infographic compositions. Do not solve this with more photos behind the same layouts.

## Hard constraints

- **Budget: exactly ₹0.** Do not purchase, subscribe, upgrade, buy credits, or call any paid API/service.
- Use only tools and assets already available in the repository, free/open-source software, and legally reusable free assets with recorded attribution.
- No Runway video generation: the connected workspace is Free and video generation is not included. Do not retry or attempt to bypass this restriction.
- Work only on `quality/inside-the-machine-redesign`. Do not merge, publish, deploy, or modify `main`.
- Preserve scientific accuracy. Distinguish training from inference; do not imply that a model literally thinks or understands as a human does.

## Creative bar

The target is a premium, tightly edited YouTube science short—not a slide deck.

1. Replace photo-background-plus-overlay scenes with **continuous visual action**: procedural 3D, shader-driven animation, particle fields, camera moves, depth, parallax, volumetric-style lighting, and physically motivated transitions.
2. Build original visual metaphors for:
   - data becoming tokens/embeddings;
   - a transformer-like network processing representations (make clear it is a conceptual visualization, not a literal physical object);
   - training as prediction error followed by parameter updates / gradient descent;
   - inference as prompt context flowing through the trained model to next-token generation;
   - uncertainty, hallucination risk, and evaluation.
3. Use real footage only where it adds documentary texture. Do not use a static photo as the principal visual for a scene.
4. Keep on-screen copy sparse and typographic; never let text cards carry the scene.
5. Design intentional shot changes, lens/camera language, motion continuity, sound cues, and a coherent color grade.
6. Avoid fake dashboards, random glowing nodes, decorative code rain, generic AI stock clichés, and inaccurate depictions of model internals.

## Execution plan

1. Inspect the whole Remotion project, existing scripts, installed packages, workflow, and current render. Identify why the current composition remains slide-like.
2. Propose a concrete 45–60 second shot plan with timecodes, narration, visual action, camera movement, transition, and sound design.
3. Implement a small number of highly polished reusable visual systems (for example: procedural embedding field, layered transformer block, animated loss/gradient descent visualization, autoregressive token reveal) and compose scenes from those systems.
4. Remove or substantially redesign the old static callout/plate treatment rather than layering more effects onto it.
5. Keep typography readable and narration scientifically careful. Maintain the existing narration unless changes are necessary for accuracy or pacing.
6. Run lint/typecheck/tests and render a low-resolution preview first; inspect frames/contact sheets and fix weak shots. Then render the 1080p master if resources permit.
7. Run the existing quality gate. Report actual command results, render dimensions/duration/fps/codecs, and any checks not performed.

## Acceptance criteria

- At least 80% of the runtime is driven by animated scene content (not static photos or text cards).
- Every major scene has visible motion with a purposeful camera move or animated transformation.
- At least three distinct original procedural visual sequences are used.
- No scene is merely a still image with text/callouts layered on top.
- No unsupported claims about model architecture or behavior.
- All third-party assets have license/source attribution.
- Zero paid services, purchases, upgrades, or credits.
- A review contact sheet and rendered preview/master are produced where possible.
- Work remains on the named feature branch; no merge to main.

## Required final report

Summarize the creative changes, files changed, commands/tests actually run, render artifact location, quality-gate result, known limitations, and confirmation that no money or paid services were used. Be candid: do not claim a render or visual review happened unless it did.
