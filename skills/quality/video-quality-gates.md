# Video Quality Assurance Skill

Render completion is a technical milestone, not visual approval. Run automated checks and a human visual review.

## Automated checks
- Verify duration, dimensions, frame rate, codecs, audio presence, and file integrity with ffprobe.
- Detect black frames, frozen frames, unexpected silence, clipping, and abrupt audio endings.
- Sample scene boundaries and regular intervals; create a contact sheet.
- Check caption contrast, safe areas, clipping, and reading time.
- Flag repeated adjacent compositions for editorial review.
- Validate storyboard timing, shot coverage, and asset/source manifest completeness.
- Save machine-readable JSON and readable Markdown reports. Missing optional analyzers are SKIP, never PASS.

## Human review
Inspect opening two seconds, every transition, dense explanatory moments, text-heavy frames, and final ten seconds. Review pacing, hierarchy, scientific accuracy, continuity, motion, and A/V sync.

## Release gate
PASS requires technical checks and a recorded visual verdict. WARN means review is needed; FAIL means do not deliver. Automated-only results are never visually approved.
