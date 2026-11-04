# Verification — 4 November 2026

## Completed locally

- `npm run check`: **27 tests passed**, TypeScript compilation and production build passed, all 15 case-study pages generated, local evidence/media links resolved.
- Playwright: **16 desktop/mobile journey cases verified across the full and targeted runs**. The expanded 14-case run passed 12 cases and exposed a diary-focus issue; the fix passed the four targeted language/diary cases. Two additional real-motion cases verified that the notebook remains focused across a moving scene boundary.
- Browser viewports: 1440×1000 and 390×844 in installed Google Chrome. Covered outside gate, booking skip, boarding, visible automatic motion, Hindi text auto-submit, stopped memory, proof card, Chalo continuation, all 15 chapters, press fallback, final ₹0 receipt, postcard download, saved Dubai chapter, missing photos, keyboard dismissal and no-JavaScript pages/PDFs. New cases also cover the bilingual greeting, voice-text language selection, notebook focus, dictated note saving, close-diary command isolation, persistent notes after refresh, visitor email consent/draft and full diary download.
- A final visual script captured Japan, Dubai and the press conference in both sizes. A known RecovPilot question returned its sourced answer. The disabled email endpoint returned HTTP 503 and sent nothing.
- Local Japan-scene rendering sample: **60 frames/s**, **17 ms p95 frame interval** in each viewport over a 2.5-second sample. This is a local headless-Chrome sample, not a phone/Safari/network benchmark or universal performance guarantee.
- The command parser accepts requested Hindi and Hinglish phrases; negated/unrecognised text does not execute. Unknown questions containing a known place name are tested for conservative refusal.
- Road-path checks sample every segment of the full itinerary: no building crossings, every point remains on a main road.
- Email adapter tests use mocked network delivery only: consent, content length, email validation, honeypot, disabled configuration, wrong origin, malformed/oversized body, rate limiting, provider rejection, timeout/error and accepted-status semantics. Diary relay tests separately verify the visitor-only recipient, fixed subject, content preservation, note limits and recipient throttling. No test email was sent from this build environment.
- `npm audit --omit=dev`: **0 known production dependency vulnerabilities** reported at check time. This is not a guarantee about future advisories.

## Size and build notes

All JavaScript/CSS chunks together: **244,610 bytes gzip** in the final verified build, below the 300,000-byte gate. The live 3D chunk is about 515 KB uncompressed / 135 KB gzip; Vite emits its standard 500 KB raw-chunk advisory. The entire scene engine is loaded lazily and the compressed budget passes. Public assets, PDFs and transcripts total about 3 MB, separate from code; evidence images use lazy loading.

Forty-six output files include the interactive entry, 15 static case studies, Work, Sources, Story, runtime notices, compressed assets and original resume PDFs. No PRD, movie reference, credential secret or model checkpoint is in the public output.

## Still requires the owner's hosting account

- The release branch has been pushed to oceancream777/PortfolioMe1.0 as codex/dam-city-memory-lane; the new application is app/. Emergent import remains to be completed.
- Emergent preview runtime, current plan prices/limits and actual remaining credits.
- Managed email connector or webhook configuration, sender verification, production origin, proxy-aware/shared rate limiting if required by the host, and real inbox receipt.
- Publishing, live HTTPS URL, physical iPhone Safari / Android, hosted cold-load performance, and real Wispr Flow app dictation into the focused field. Tests validate committed text; they do not impersonate the Wispr desktop client.
- GitHub Actions workflow is prepared but has not run on GitHub.

The source bundle is ready for handoff. No public deployment or email integration is claimed to be live.

## Cyberpunk and radio revision

The night-city revision adds emissive street/building trim, skyline/traffic, visible three-act memory actions, detailed episode summaries, year signboards and a rear-saddle camera during travel. The 27 unit checks and production build pass; six affected desktop/mobile journey checks pass. Two viewport captures of the backseat camera and the Japan/Dubai scenes were inspected. The local Japan render sample remains 60 FPS / 17 ms p95; this is not a physical-phone benchmark. The two new desktop/mobile music tests pass: browser audio starts with travel, mute suspends the context, unmute resumes it, and Play/Pause controls work. See CYBERPUNK-REVISION.md and MUSIC.md for the latest product direction.
