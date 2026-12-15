# OpenMontage Production Toolchain — Inside the Machine

## Existing repository capabilities
OpenMontage already includes adapters and skills for image/video generation, 3D/Blender, Three.js, diagrams, D3, Manim, Remotion, FFmpeg, stock retrieval, transcription, speech synthesis, music, sound effects, audio mixing, frame sampling, and visual QA. Prefer existing selectors and adapters over duplicate dependencies.

## Recommended routing
| Need | Preferred capability | Fallback |
|---|---|---|
| Evidence-led research | Explainer research director + source ledger | Primary-source review |
| Mechanism diagrams | D3 / Mermaid / custom SVG | Remotion vector build |
| Hero stills and textures | Image selector + art bible | Procedural SVG/canvas |
| Spatial mechanism shots | Three.js / Blender / 3D assets | Layered 2.5D Remotion |
| Mathematical explanation | Manim | Remotion |
| Motion/editing | Remotion; GSAP for complex choreography | CSS/WAAPI |
| Real-world footage | Curated stock adapters with provenance | Bespoke generated plates |
| Narration | TTS selector + pronunciation review | Edge TTS |
| Sound design | Music/SFX selectors + audio mixer | Original procedural score |
| Media analysis | FFmpeg + frame sampler + visual QA | Manual playback |

## Provider governance
Discover availability and credentials before selecting a route. Never assume an API key, quota, or paid provider is configured. Record provider/model, prompt, seed, source/license, cost, and asset hash. Use previews before full renders. Never silently substitute or downgrade a provider.

## Current project baseline
The film is 60 seconds, 1920×1080, 30fps, Remotion with AAC narration/music. Improve shot variety, bespoke visual assets, sound design, and QA before adding dependencies.
