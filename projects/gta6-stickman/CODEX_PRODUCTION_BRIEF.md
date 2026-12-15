# GTA 6-Inspired 3D Stickman Fan Animation — Production Brief

## Mission
Create a polished, approximately 3-minute, cinematic 3D stickman fan animation inspired by the broad atmosphere of GTA 6: a sun-soaked coastal crime city, neon nightlife, supercars, chaotic pursuits, and two contrasting protagonists. This must be an original fan-made animation, not an imitation of official Rockstar footage or a recreation of unreleased game content.

## Hard constraints
- Budget: strictly ₹0. Do not buy assets, subscriptions, credits, music, plugins, or services. Do not upgrade Runway or any other service. Do not call paid APIs.
- Use free/open-source tools and assets already available in the repository or clearly free to use.
- Work only on branch `feature/gta6-stickman-3d`. Do not modify or merge into `main`, publish, or deploy.
- Do not use ripped GTA 6/game footage, official logos, proprietary models, or copyrighted soundtrack. Do not imply official affiliation.
- Use original stylized stickman characters, vehicles, city assets, dialogue, and score/sound design. Track attribution and licenses for any external assets.
- Do not claim a render exists unless it has actually been produced and inspected.

## Creative direction
A premium stylized 3D animated short, not a slideshow, motion-comic, or sequence of static posters. Build a coherent world with continuous character motion, readable acting, camera choreography, depth, lighting, atmosphere, and motivated transitions. Stickmen should have recognizable silhouettes, articulated limbs, expressive poses, and consistent designs across shots. Environments should feel like a fictional tropical coastal metropolis inspired by Miami/Vice City without copying exact game assets.

Visual language:
- Golden-hour peach/pink sky, humid haze, palm-lined boulevards, art-deco inspired architecture, canals, marina, neon nightlife, rain-slick streets.
- Stylized 3D with cinematic materials, reflections, volumetric-feeling lighting where feasible, depth of field used sparingly, and strong composition.
- Camera: tracking, crane, orbit, low-angle car tracking, whip-pan transitions, aerial establishing moves.
- Palette and visual rhythm should evolve from warm sunset to saturated night and back to dawn.
- Sound: original/free-to-use cinematic score or procedural music; layered engine, tire, city, rain, radio-static and foley effects. No GTA soundtrack or unlicensed audio.

## Story premise
Two original stickman partners — one impulsive wheelman and one calculating planner — arrive in a fictional coastal city chasing a fresh start. A simple job spirals into a city-wide pursuit. Their partnership is tested, then they escape by trusting each other. Keep the tone adventurous and playful rather than graphic.

## 3-minute story / shot map (180 seconds)
1. **0–12s — Cold open: the city wakes**  
   Aerial flyover of a fictional tropical coastal city at sunset. Camera dives between towers toward a moving car. Title treatment: “VICE CITY: STICKMAN STORIES” (working title; original title design, no official GTA logo).

2. **12–28s — Two arrivals**  
   Introduce the two stickman leads in separate moving shots: one steps out of a bus at a sunlit terminal; the other leans against a compact custom sports coupe at a marina. Distinct silhouettes, gestures, and wardrobe accents.

3. **28–45s — The city as a character**  
   Continuous travel montage: palm boulevard, beach boardwalk, neon storefronts, marina boats, overpass traffic. Stickmen interact with the environment; avoid static postcard cuts.

4. **45–62s — The offer**  
   In a small back-room garage, the planner unfolds a hand-drawn route map on a workbench. The wheelman spins a key ring. A close-up of their exchange establishes the job without explaining a real-world crime method.

5. **62–82s — The setup**  
   Stylized preparation montage: car inspection, seat belts click, engine starts, garage shutter rises, camera tracks the car into the street. Emphasize anticipation and character acting.

6. **82–108s — The chase begins**  
   A fictional security patrol notices the pair. The car accelerates through a wide boulevard. Use safe, readable cinematic action: sweeping turns, traffic gaps, tire spray, low tracking shots, no graphic collisions or pedestrian harm.

7. **108–128s — Escalation through the city**  
   Pursuit crosses a bridge, enters a neon entertainment district, and passes a waterfront market. Alternate interior reaction shots with exterior tracking. The partners disagree; their body language carries the beat.

8. **128–145s — The setback**  
   Rain begins. The car slides into a quiet service lane and stalls. A brief comedic beat: both stickmen look at the dashboard, then at each other. The planner spots a route out through a canal-side maintenance path.

9. **145–163s — Teamwork escape**  
   They abandon the car and sprint through a stylized service walkway to a small boat. Show clear, non-technical action and strong character animation. A moving camera follows them to the water.

10. **163–174s — Dawn reset**  
    The boat glides across calm water as the sky turns gold. The two share a relieved look; city skyline recedes. Emotional release, not a sequel promise.

11. **174–180s — End card**  
    Original end title: “A STICKMAN FAN ANIMATION — INSPIRED BY OPEN-WORLD CRIME STORIES”. Include a small non-affiliation note: “Unofficial fan-made concept. Not affiliated with Rockstar Games.” No GTA logo.

## Production requirements
- Inspect the existing repository structure and available render pipeline before implementation.
- Use the existing Remotion project if appropriate; add Three.js/WebGL or procedural 3D systems only if compatible with the current stack and available dependencies.
- Build reusable assets: two rigged/procedurally articulated stickman characters, one original car, modular city blocks, palms, street furniture, bridge, marina, garage, and small boat.
- Prefer procedural geometry and original materials over stock imagery. Use a coherent 3D scene for each shot; no still image with text as a substitute for animation.
- Maintain character continuity: proportions, colors, accessories, and movement style must remain consistent.
- Animate body mechanics (walk, run, turn, sit, drive, gesture, react) with believable timing and readable silhouettes.
- Animate vehicles and camera in world space; use parallax, moving lights, reflections, environmental motion, and motivated transitions.
- If full 3D rendering is too expensive or incompatible, choose a lightweight, genuinely animated 3D/stylized hybrid rather than a slideshow.
- Add narration only if it strengthens the story; prioritize character-driven visual storytelling and concise dialogue/subtitles.
- Use only properly licensed/free audio; record source and license details in an attribution file.

## Quality gates
- Target 180 seconds, 16:9, 1920x1080, 30 fps if resources permit; make a lower-resolution preview first.
- At least 80% of runtime must contain visible animation (character, camera, vehicle, environment, or lighting movement).
- Every major sequence must have a distinct animated action and camera plan.
- No scene may rely solely on a still photo or a title card for more than a brief transition.
- Render a contact sheet and representative frame grabs; inspect the actual preview, not only code.
- Check audio sync, clipping, scene continuity, frame pacing, text legibility, and render errors.
- Run repository tests and available quality gates; fix obvious issues before final render.
- Report actual output path, duration, resolution, fps, codec, tests, and remaining limitations. If rendering cannot be completed in the environment, say so plainly and provide reproducible local render steps.

## Deliverables
1. Implemented animation project and reusable procedural assets.
2. Shot/storyboard data and concise creative rationale.
3. Preview render and contact sheet if environment permits.
4. Final render if resources permit.
5. Audio/asset attribution and licensing notes.
6. Honest completion report with tests, render evidence, and confirmation that spend was ₹0.
