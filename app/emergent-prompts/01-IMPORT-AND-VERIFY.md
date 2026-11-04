# Prompt 1 — comprehensive import brief

Set a 10-credit run cap first. Paste everything below after importing the GitHub repository into a NEW Emergent web-app job.

---

You are importing a completed project called D’aM City for Aryan Mahanta. My total project ceiling is 300 Emergent credits INCLUDING publishing; use my actual current balance if lower. Preserve 100 credits for hosting and 50 contingency. This run has a 10-credit cap. Do not create multiple published apps or start an open-ended redesign. Report actual tests, files changed, and the next smallest action.

Read README.md, docs/ACCEPTANCE.md, docs/SCENE-DIRECTION.md, docs/SOURCE-COVERAGE.md, docs/DIARY-AND-VOICE.md and emergent-prompts/00-START-HERE.md. Locate the package.json named dam-city and use that directory as the application root. Preserve the lockfile and existing assets.

PRODUCT CONTRACT

1. This is an immersive passive-passenger simulator through Aryan’s portfolio as a city. The visitor starts outside the gate, books a fictional ride, meets Aryan and boards his original motorcycle-sidecar. No real fare, visitor avatar, steering, acceleration or free-roam route selection.
2. Aryan drives on a predetermined road route. Present-day Aryan drives while the SAME photo-informed Aryan rig performs in each earlier memory, with era-specific outfits. Other actors are fictional. Keep the original shared rig; do not replace it with unrelated avatars per scene.
3. Fifteen memory chapters: campus/E-Cell, buildathon, campus case competition, IIT Bombay, Princeton, Japan/University of Tokyo/owner-described ambassador and hackathon, Euro Exim, OneLab, Loan Sakhi, merchant credit, RecovPilot, risk modelling, DIFC Dubai company project, HPAIR and credentials. Then press conference and farewell. src/data.ts is the content source.
4. The bike visibly moves on the road, slows for five-second glimpses, and stops for repeating 15-second live 3D memories with short explanatory dialogue. Continue/skip works at any time. Dense resume details stay in expanded evidence cards and shareable case pages.
5. Before boarding, Aryan asks in a dialogue box whether the visitor is comfortable conversing in English or Hindi. Assume they have WISPR FLOW. Automatically focus the reply field. Their dictated English/Hindi reply selects the language; ambiguous text does not choose silently. Confirm and board automatically. English is the initial default, and the chosen language controls driver guidance, control labels and optional native dictation locale.
6. WISPR FLOW IS PRIMARY for both commands and personal notes. It dictates text into the focused field using the visitor’s existing app shortcut. No fake Flow OAuth, meeting-notes connection, hotword SDK or automatic microphone permission. The website cannot change Flow’s own app settings; tell visitors to use their chosen language there. Browser dictation stays a secondary explicit option.
7. English commands: Stop here / Pause / Continue / Skip this event. Hindi/Hinglish alternatives: रुको भैया / इधर रुक जा भैया / Ruko bhaiya / चलो भैया / Chalo bhaiya. Exact phrases auto-submit after 650 ms of stable text; discreet tap/keyboard equivalents remain.
8. A travel diary accompanies the passenger. The driver explains Open diary / Close diary at pickup. Opening focuses the notes textarea for Wispr dictation. The ride continues behind it. A separate dictated Close diary (or डायरी बंद करो) saves and returns to the ride. Ordinary notes are never interpreted as driving commands. Notes attach to the memory where writing began, autosave locally, remain editable after refresh, and can be downloaded or cleared. They are visitor impressions, not changes to Aryan’s portfolio.
9. At farewell, visitors enter THEIR OWN email and explicitly consent to receiving ALL diary notes. Prepared endpoint: POST /api/diary-email. It must send only to that visitor, never CC/BCC Aryan or subscribe anyone. Default build exports/drafts until integration is enabled. Keep notes and download available on failure.
10. At the press conference, seated live 3D Aryan remains visible beside the question panel. The visitor is only a POV. Local curated answers cite sources. Unknown questions use the separate email-to-Aryan flow: POST /api/questions. Do not invent biographical answers. Original evidence remains in its supplied English wording.
11. Finish with the fictional ₹0 receipt, diary delivery and collaboration invitation. Preserve reduced-motion mode, local progress, accessible work view and no-JavaScript source/case pages.

FACTS AND ART

Keep ALL supplied resume variants and claims. Do not erase disputed claims or silently choose a year/rank/title. Attribute differences inside expanded evidence. Projections and pilot results stay qualified. Invented gestures, fictional supporting people and illustrative dialogue are authorised and labelled dramatization; do not add unprovided achievements, employers, financial metrics or named third-party quotations. Inspect docs/ASSETS.md for photo/wardrobe provenance.

IMPLEMENTATION

React + TypeScript + Vite, browser Three.js, original procedural actors. src/Game.tsx + world.ts drive the roads; avatar.ts defines the shared identity; data.ts and faq.ts hold portfolio content; language.ts supports the greeting and driver guidance; diary.ts and TravelDiary.tsx implement personal notes. No GPU/model server, live LLM, database, paid maps or analytics is required.

Install/build/check: npm ci && npm run check. Static output: dist/. For both email endpoints use npm start or the minimum host-supported server adaptation; PORT is honoured. Scripts/questions.mjs and scripts/diary-email.mjs are disabled-by-default server connector adapters. They may be adapted to the actual managed connector’s documented SDK; never invent a provider endpoint. Secrets belong server-side only. Static case pages from scripts/prerender.mjs must remain in the output.

TASK FOR THIS RUN

1. Report the actual imported app root and confirm the above source/assets exist.
2. Install from the lockfile and run npm run check. Do not claim unrun tests passed.
3. Configure the supported Emergent preview/start command with minimum changes. If a frontend subfolder is required, move the existing app once and update commands; do not regenerate features.
4. Verify gate → booking → Aryan’s spoken-text language choice → visible automatic ride → stop → evidence → continue. Verify Open diary focuses notes and Close diary saves them.
5. Report results and stop. No publishing, new image/video generation, database, model integration or connector emails in this run. The separate email prompt is next.

If files are missing or the repository is wrong, report that specific issue instead of spending credits recreating the project.

LATEST VISUAL REVISION — read docs/CYBERPUNK-REVISION.md before editing. The owner explicitly requests modern cyberpunk night-city styling, visible action in every event, concrete explanatory descriptions, event-year signboards, and a backseat travel POV showing Aryan's back as he drives. The code has been revised accordingly. Preserve this latest direction; it supersedes the early pastel/clay art brief. Inspect the active animations with reduced motion OFF. If the OS requests reduced motion, preserve the visible opt-in rather than silently calling static scenes animated. Give Dubai an undated sign until its year is supplied; never invent an exact year.

MUSIC: retain City After Dark, the included original 90s-inspired procedural cyberpunk soundtrack (src/audio.ts, docs/MUSIC.md). Default music preference is on; booking/boarding unlocks Web Audio and music plays during travel. Preserve visible Play/Pause and independent Mute controls, hidden-tab pause and browser autoplay handling. Do not replace it with an unlicensed commercial song or add a paid music API. No additional asset-generation spend is needed.
