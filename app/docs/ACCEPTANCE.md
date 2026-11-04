# Release acceptance contract

The latest owner clarifications override the PRD's earlier scope/budget. The experience is a passive passenger simulator; every supplied portfolio headline has a memory. Budget: 300 Emergent credits total including publishing. Stop local work at the Emergent handoff; platform account configuration and publication happen there.

## Journey

- Outside-city checkpoint, fictional booking, meet Aryan, board the original motorcycle-sidecar.
- Automatic motion only. All route waypoints stay on the main roads. The visitor has no steering, acceleration controls or avatar.
- Aryan's consistent original 3D rig drives the bike and performs in each past memory. Campus, competition, Japan, conference and Dubai outfits reference the supplied photos. Supporting actors are fictional.
- Fifteen chapter locations, then the press conference and farewell. Five-second glimpses; Ruko starts a repeating 15-second memory. Chalo continues without waiting for the loop to finish. Nearby scenery, wheel motion, route marker, captions and event cards communicate progress.
- Late stop text within 1.2 seconds of leaving a memory returns to that memory. Pausing/hidden tabs halt motion. Reduced motion skips transit animation and waits for explicit advance.
- Wispr Flow operates as focused-field text dictation. No website OAuth or Flow meeting-notes access. Hindi and Hinglish aliases auto-submit after 650 ms of stable text; the Go button remains available. Optional browser dictation requires explicit action and may use the browser vendor's speech service.
- Stop/continue are the only ride commands. Evidence navigation is a separate, accessible way to read the portfolio and does not steer the bike.
- Final press conference: seated live 3D Aryan, visitor POV, sourced local questions. Unsupported questions can be drafted by email; optional server delivery must first be configured in Emergent.

## Content

All three source resumes are available in full, with static transcriptions and original PDFs. Every chapter has a shareable static case page, role, contribution, source claims, caveats, links and images where supplied. Source disagreements remain attributed. Invented staging is labelled as dramatization. No unprovided metrics, quotations, employers or awards are added.

## Performance and reliability

The finished app uses browser geometry and local assets. No live generative AI, GPU service, visitor database, paid map API, external font or analytics is required. The JavaScript/CSS compressed-size gate is 300 KB for all chunks combined; images and source PDFs are separately budgeted. WebGL failures expose the complete text edition. Missing photo files show an informative placeholder. Image-heavy evidence loads on demand.

Run npm run check and the Playwright journey suite before release. Preview must show the correct current code and all static case links. Physical phone, Safari, deployed latency and email inbox receipt are host-stage checks, not inferred from desktop emulation.

## Hosted acceptance still required

1. Import the supplied application root in a new Emergent job.
2. Complete connector/sender setup and test a single consented email; verify receipt.
3. Publish exactly one app after checking the displayed recurring credit cost.
4. Smoke-test the public URL from a phone, including direct evidence links, command dictation, reduced motion and refresh.
5. Record URL, source commit, credits remaining, hosting renewal price and rollback version.

The local deliverable alone is not proof of a live deployment. Follow emergent-prompts/ in order to finish this acceptance criterion.

Default voice language is **English**. Main phrases: **Stop here**, **Pause**, **Continue**, **Skip this event**. Native browser dictation defaults to en-IN with an optional Hindi selector. Wispr Flow uses the visitor’s own app-language setting. Hindi/Hinglish Ruko and Chalo remain supported alternatives. Never remove them when changing the default.

Before boarding (including resumed visits), Aryan asks in a bilingual dialogue box whether the visitor prefers English or Hindi. The visitor is assumed to have **Wispr Flow**; the reply field receives focus automatically. Saying “English” or “Hindi” into Flow commits text that the site recognises after 650 ms. Unknown/ambiguous replies never choose silently. After confirmation, boarding begins automatically. English is the initial UI default; the chosen language controls driver guidance, stop/continue labels and optional browser-dictation locale. Wispr remains the primary tool and uses its own app language settings; no website OAuth or microphone permission is required for this route. Source resumes and detailed evidence remain in their supplied English wording.

## Visitor diary (latest owner requirement)

Wispr Flow serves two purposes: ride commands and personal note-taking. “Open diary” / “डायरी खोलो” opens a notebook and focuses its text area. The visitor dictates thoughts about the portfolio; the ride continues behind the notebook. A separate dictated “Close diary” / “डायरी बंद करो” saves the current text and returns focus to the ride. Other dictated thoughts are never interpreted as ride commands while the notes field is active. A persistent diary button and pickup instructions teach the interaction.

Notes are associated with the memory where writing began, autosaved locally, editable and downloadable. They are personal visitor impressions, not additions to Aryan's factual portfolio. Limit: 40 notes, 2,000 characters each, 20,000 total. Settings can clear the diary independently of route progress. At farewell, the visitor enters their own email and consents to delivery of all notes. The prepared POST /api/diary-email endpoint sends only to that visitor; it never copies Aryan or subscribes the visitor. Default mode provides export/email draft until Emergent connects direct delivery. Preserve notes on email failure.
