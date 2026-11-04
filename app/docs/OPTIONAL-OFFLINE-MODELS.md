# Optional offline art pipeline — not required for launch

The PRD names Wan, LTX and ComfyUI as possible asset-creation tools, while explicitly ruling out per-visitor video generation/GPU serving. The shipped build already has original animated geometry, so none of these is a deployment dependency. Do not spend the 100-credit hosting reserve on model experiments.

Official upstreams checked for this handoff:

- Wan2.1: https://github.com/Wan-Video/Wan2.1 — open video-generation repository with model/download instructions and hardware guidance. Its Apache-2.0 repository notice does not replace checking the chosen checkpoint and its usage terms.
- LTX-2: https://github.com/Lightricks/LTX-2 — official inference/training repository. Review the exact selected model's weight license (the repository contains multiple license files), not merely the code license badge. PRD references to LTX-2.5 requirements should be rechecked for the chosen checkpoint.
- ComfyUI: https://github.com/Comfy-Org/ComfyUI — workflow host for a separate compatible machine. It does not make GPU inference part of Emergent hosting.

If a later visual pass is explicitly budgeted:

1. Use the approved driver/portrait and scene-manifest.json as the identity and shot brief. Choose one difficult scene first, not fifteen batches.
2. Pin upstream commit, checkpoint identifier and hash; record the actual code/weight/output license. Run on a compatible offline GPU source with a separately agreed cost ceiling.
3. Export a ComfyUI API workflow or use the selected upstream's documented inference command. Do not paste guessed node IDs or undocumented endpoints into Emergent.
4. Generate short controlled shots, inspect anatomy/identity and remove invented labels/results. Match the opening/closing pose and time the captions outside the image.
5. If adopting pre-rendered clips later, encode a small muted H.264 MP4/WebM plus poster, load only the nearby scene, pause hidden clips, and keep the current live-geometry/text fallback.
6. Record actual model/version, seed, prompt, reference files, output hashes and license. Replace just that scene after comparison; keep the 5-second / 15-second controls and original evidence.

This is an optional production recipe, not a claim of a tested LTX/Wan pipeline, generated video collection or hosted model service. Launch does not depend on it.
