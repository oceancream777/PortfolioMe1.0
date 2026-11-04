# D’aM City — guided passenger portfolio

A browser-native memory-lane ride for Aryan Mahanta. The visitor books a fictional ride, meets Aryan, and rides as a passive passenger along a predetermined road route. Fifteen roadside memories contain original live 3D actors and explanatory dialogue. Aryan drives in the present and is also the main character in every past memory.

- Five-second glimpses; stop for repeating 15-second memories; skip at any time.
- Wispr Flow is primary for the language greeting, ride commands and travel diary. Text dictation: “Ruko bhaiya” / “इधर रुक जा भैया” and “Chalo bhaiya” / “चलो भैया”. Exact phrases auto-submit after 650 ms of stable text; Go/tap equivalents remain.
- No steering, player avatar, visitor account, real payment, runtime generative model, or GPU server.
- Press conference with sourced local answers; unknown questions offer a consent-based email draft. Optional server relay prepared for Emergent's email integration.
- All three original resumes retained, including differing claims and source wording. Fifteen shareable static case-study pages work without JavaScript.

## Run

Node 22.18+ (Node 22 LTS recommended). From this directory:

```sh
npm ci
npm run check
npm start
```

Open http://localhost:3000. For development use `npm run dev`.

`npm run build` creates `dist/`. Hosting can serve `dist/` directly. To enable the optional email endpoint, use `npm start` (or port `scripts/questions.mjs` into the host's server route without changing its public contract). `PORT` is supported. No database is needed.

## Verification

```sh
npm test
npm run build
node scripts/verify-build.mjs
npx playwright install chromium
npm run test:e2e
```

Start the production server before E2E testing. Existing local Chrome can be used with `CHROME_PATH` instead of downloading Chromium. Real iPhone Safari / Android and hosted network performance still require deployment checks; desktop mobile emulation is not a physical-device benchmark.

## Where to work

- `src/App.tsx`: ride flow, command input, source cards, press conference.
- `src/Game.tsx`: autonomous road motion, passenger camera, original Three.js scenes.
- `src/avatar.ts`: one photo-informed Aryan rig with era-specific outfits; fictional supporting cast.
- `src/world.ts`: street map and event locations.
- `src/data.ts`: complete source-backed portfolio content.
- `src/faq.ts`: curated answers; low-confidence input is not answered speculatively.
- `src/TravelDiary.tsx` and `src/diary.ts`: private local notes, voice open/close, export and visitor delivery form.
- `src/language.ts`: bilingual greeting recognition and driver guidance.
- `scripts/diary-email.mjs`: disabled-by-default visitor-only diary email adapter.
- `src/engine.ts`: deterministic scene helpers and Hindi/Hinglish command dictionary.
- `scripts/prerender.mjs`: ordinary HTML case studies and full source-library pages.
- `scripts/questions.mjs`: disabled-by-default email relay adapter.
- `emergent-prompts/`: copy/paste handoff, in order.
- `docs/`: source coverage, asset provenance, scene direction and verification notes.

## Emergent handoff

Read `emergent-prompts/00-START-HERE.md`. The current budget is **300 Emergent credits total**, not $300. The proposed allocation reserves 100 credits for publishing / first renewals, 150 for controlled adaptation and email setup, and 50 contingency. Confirm the publishing panel's current tier cost before spending; credits consumed by integrations come from the same balance where applicable. The remaining work is account import, integration configuration and hosted validation—not regenerating the city.

## Scope and truth

The user authorised invented staging around supplied life-event headlines. Fictional dialogue and animations are labelled dramatization. Numeric resume claims, roles and date differences stay attributed. The Tokyo ambassador and hackathon, Dubai company project, and campus case competition include owner-provided context from the build conversation. This does not add invented employers, financial results or named third-party quotations.

Original source images remain in the parent reference folders; only selected compressed derivatives and the three original resume PDFs are in `public/`. The movie reference is not shipped. No source credentials are present. The PRD is an internal source, not a public download.

## Release artifacts

`node scripts/package.mjs` prepares a clean `release/source/` tree and a SHA-256 manifest. Use that tree or the supplied source ZIP for GitHub. The separately supplied static-site ZIP contains only `dist/`; it serves the default email-draft mode and does not include a server email relay.

See `docs/VERIFICATION.md` for actual local results and the remaining hosted checks. `docs/DEPLOYMENT-RECORD.md` is the final release record. `npm start` reads a local `.env` if present; account deployments should use the hosting platform's server-side secret settings.

Default voice language is **English**. Main phrases: **Stop here**, **Pause**, **Continue**, **Skip this event**. Native browser dictation defaults to en-IN with an optional Hindi selector. Wispr Flow uses the visitor’s own app-language setting. Hindi/Hinglish Ruko and Chalo remain supported alternatives. Never remove them when changing the default.

Before boarding (including resumed visits), Aryan asks in a bilingual dialogue box whether the visitor prefers English or Hindi. The visitor is assumed to have **Wispr Flow**; the reply field receives focus automatically. Saying “English” or “Hindi” into Flow commits text that the site recognises after 650 ms. Unknown/ambiguous replies never choose silently. After confirmation, boarding begins automatically. English is the initial UI default; the chosen language controls driver guidance, stop/continue labels and optional browser-dictation locale. Wispr remains the primary tool and uses its own app language settings; no website OAuth or microphone permission is required for this route. Source resumes and detailed evidence remain in their supplied English wording.

## Visitor diary (latest owner requirement)

Wispr Flow serves two purposes: ride commands and personal note-taking. “Open diary” / “डायरी खोलो” opens a notebook and focuses its text area. The visitor dictates thoughts about the portfolio; the ride continues behind the notebook. A separate dictated “Close diary” / “डायरी बंद करो” saves the current text and returns focus to the ride. Other dictated thoughts are never interpreted as ride commands while the notes field is active. A persistent diary button and pickup instructions teach the interaction.

Notes are associated with the memory where writing began, autosaved locally, editable and downloadable. They are personal visitor impressions, not additions to Aryan's factual portfolio. Limit: 40 notes, 2,000 characters each, 20,000 total. Settings can clear the diary independently of route progress. At farewell, the visitor enters their own email and consents to delivery of all notes. The prepared POST /api/diary-email endpoint sends only to that visitor; it never copies Aryan or subscribes the visitor. Default mode provides export/email draft until Emergent connects direct delivery. Preserve notes on email failure.
