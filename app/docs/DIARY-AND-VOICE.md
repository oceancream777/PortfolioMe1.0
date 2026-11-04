# Wispr Flow: the passenger's voice and notebook

## Before boarding

Aryan asks, in a bilingual dialogue box: “Before we begin, are you more comfortable conversing in English or Hindi?” The visitor is assumed to have Wispr Flow. The reply field focuses automatically; the visitor uses their existing Flow shortcut and says English or Hindi. The site receives committed text, recognises the choice after 650 ms, confirms it and boards automatically after 1.6 seconds. Ambiguous answers never select a language silently. A manual confirm/boarding button remains as an accessibility fallback.

English is the initial UI/default microphone locale; the confirmed choice sets the driver's guidance and ride-control wording. Hindi and English commands both remain recognised. The site cannot remotely change the visitor's Wispr Flow app language; the help panel explains that the visitor should choose the same language there. No Flow OAuth, meeting-note connector, continuous microphone access or fabricated voice SDK is used. Optional browser dictation is secondary and user-initiated.

## Ride vocabulary

- English stop: Stop here / Pause / Pause the ride / Please stop.
- English continue: Continue / Skip this event / Resume / Next event / Keep going.
- Hindi/Hinglish stop: रुको भैया / इधर रुक जा भैया / Ruko bhaiya / Ruk ja bhaiya.
- Hindi/Hinglish continue: चलो भैया / Chalo bhaiya.
- Open notebook: Open diary / Open my diary / Take notes / डायरी खोलो / Diary kholo.
- Close notebook: Close diary / Close my diary / डायरी बंद करो / Diary band karo.

A focused ride command field interprets only exact supported phrases after a brief pause. Negation or a sentence merely mentioning a command does not execute it. At the press conference, the separate question field receives the question rather than controlling the bike.

## Notebook interaction

The pickup dialogue and persistent diary button teach how to open/close the diary. Opening focuses a lined textarea. The visitor can dictate impressions, questions to revisit, hiring notes or portfolio feedback. The city keeps moving; the note's location stays attached to the point where writing began. Arriving at the conference/farewell does not interrupt an open notebook.

A separate Wispr insertion containing exactly Close diary (or its aliases) closes the notebook without adding that command to the note. Ordinary dictated paragraphs, including ones that mention closing a diary, remain text. Typing and explicit Close diary are reliable fallbacks. Notes autosave on change, can be selected and edited, and remain after refresh. Settings can clear the diary independently. Never treat diary notes as factual biography, public comments or training data.

Limits: 40 notes, 2,000 characters each, 20,000 characters total. Local storage can fail under restrictive browser settings; the interface reports that and offers text download. The owner receives no copy automatically.

## Farewell and email

The farewell receipt includes the note count, an email-address field and explicit consent. Every nonempty note is assembled with its location into a plain-text diary. Download is always available. The default build offers a short email draft where mailto length is practical; larger diaries use download until direct delivery is configured.

For direct delivery, Emergent must connect POST /api/diary-email using scripts/diary-email.mjs and set DIARY_EMAIL_ENABLED=true and VITE_DIARY_DELIVERY=server. The existing configured email connector can serve this and the separate question route. Only the validated visitor address receives the diary; no CC/BCC to Aryan, subscription, CRM or visitor database. The server generates the fixed subject and plain body and validates consent, origin, size, note limits, honeypot and rate limits.

HTTP202 means the provider accepted the message, not guaranteed inbox receipt. On failure the notes remain local and downloadable. In-memory limits are single-instance defaults; adapt to the host's supported shared limiter and trusted client-IP source before public deployment.

## Test boundary

Automated tests insert the text Wispr would commit. They validate the website's focus, interpretation, storage, routing and download behavior. They do not claim to test the visitor's installed Wispr application, account or operating-system shortcut. Real Flow dictation and real email receipt are final hosted acceptance checks.
