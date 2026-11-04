# Image inspection, appearance and asset provenance

All 16 supplied images were visually inspected, including both HEIC images after conversion for viewing. The originals remain untouched in the parent reference folders.

## Appearance references

- Me/IMG_5833_Original.jpg and Me/IMG_0617.jpg: face shape, dark upswept hair, brows, warm skin tone and clean-shaven appearance. Used as visual references for generated character artwork and the shared procedural rig. Only a compressed portrait derivative is public.
- Bike/b1.jpg and Bike/b2.jpeg: motorcycle-sidecar layout inspiration. These film-reference images are not shipped. The teal/cream bike and orange-shirt driver are original designs.
- Ecell_VIT/IMG_8611.HEIC: navy long kurta, cream trousers, lanyard; campus outfit.
- Ecell_VIT/IIT_Bombay/IMG_6248.HEIC: black/dark shirt and trousers, white shoes, blue lanyard; competition outfit.
- UTokyo_Harvard_International/aryan-tokyo.jpg and aryan-tokyo-walk.jpg: cream waistcoat, white shirt, burgundy-striped tie, grey trousers; Japan outfit and boulevard cues.
- hpair-moment.jpg: navy jacket and white shirt; conference outfit. The accompanying person is not identified by the animation.
- hpair-leads.jpg and hpair-certificate.jpeg: delegation/stage context and certificate details; originals' meaning is preserved in linked evidence.
- DIFC_Tabby/6a9cfc94-debc-44af-83d0-55f7e5e816ee.JPG and 9db40214-124b-45ed-b9e6-4a6b44766493.JPG: white shirt, pale tie, grey trousers; DIFC and Emirates Financial Towers environment cues.
- Certs/nism-certificate.png and oracle-certificate.png: credential text/date reference; used in evidence cards, not as texture on a fabricated award.
- Prj_Pics/recovpilot-agent.png: purple conceptual project graphic; kept as an illustration.

## Generated raster assets

The included image-generation tool created original assets from the supplied references during this build. No LTX/Wan output is represented as having been generated.

- public/assets/driver.webp: original teal/cream motorcycle-sidecar, matching warm 3D emoji-style Aryan with orange shirt, greeting wave, empty passenger seat, transparent background. Final source generation ID: exec-ac926b6c-4950-41b8-8771-a1bef6b709ce. Used at pickup.
- public/assets/poses.webp: eight original Aryan poses in a 4×2 transparent sheet: greet, speak, study, organise documents, present chart, explain phone, build, press host. Generation ID: exec-765484b5-7840-43e5-98f3-b239f159ff22. Available for UI/evidence artwork.
- public/assets/city.webp: original clay-style city panorama, generation ID exec-b0173e3f-87fb-465f-a1c8-e2361815ade9. A supporting art asset; the primary city is live geometry.

The exact generation request history remains in the build chat; these descriptions record the creative brief and provenance, not a claim that image generation is deterministically reproducible from a seed. Generated art is supplied under the applicable generation-service terms; no third-party trademark/likeness clearance is asserted.

## Live 3D assets

src/avatar.ts creates the single shared Aryan identity with six wardrobe variants. Geometry is original, deliberately stylised and lightweight. Fictional cast uses different clothes, hair silhouettes, proportions and skin treatment. src/Game.tsx supplies original vehicle, city, signs and event props. No proprietary Memoji file or Apple avatar asset is embedded. “Memoji” describes the requested expressive style.

Reference photos and resumes are owner-supplied, not claimed to be open-source media. Do not relicense them as MIT alongside source code. Keep original evidence/source credit when reusing derivatives. Generated animations are illustrative; the interface labels them accordingly.

## Open-source runtime and optional models

Three.js, React, Vite, TypeScript and Lucide support the browser implementation. Dependency license files remain available in their installed packages; THIRD-PARTY-NOTICES.txt records included runtime notices. No model weights or GPU requirement ship to visitors.

The PRD explicitly permits limited/no-model launch and offline generation. This build follows that route: procedural actors supply the requested live 3D motion and control cost. Model research and a future optional workflow are in OPTIONAL-OFFLINE-MODELS.md; those models were not downloaded or executed.

Latest music: City After Dark is an original procedural 110 BPM cyberpunk/synthwave composition, generated in-browser without external recordings or samples. See MUSIC.md for use permission and playback controls. The night-city palette supersedes the initial clay-city art direction; the original pickup character artwork remains.
