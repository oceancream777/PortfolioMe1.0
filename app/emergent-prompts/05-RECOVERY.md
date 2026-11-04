# Recovery prompts — one at a time, 5–10 credit cap

## Wrong repository / empty import

Stop generation. Show the repository, branch, commit and path currently imported. The correct app root contains package.json named dam-city, src/Game.tsx, src/avatar.ts and emergent-prompts/. If the import cannot be corrected inside this job, preserve the current source and tell me to create a new import job; do not invent missing files. Do not publish this job.

## Build failed

Show the FIRST failing command and relevant error lines. Compare Node version to >=22.18, confirm package-lock.json is used and do not change dependency versions speculatively. Fix only the demonstrated failure, then rerun that command and npm run check. Stop after one verified repair.

## Blank 3D view

Inspect console errors, WebGL support, canvas dimensions and asset requests. Keep the low-power content fallback and direct work link working. Check src/Game.tsx and the canvas mount lifecycle. Do not install a new game engine or regenerate images. Verify with a screenshot and an interaction.

## Chalo or Ruko failed

Reproduce with the exact committed text and scene timing. Inspect normalization in src/engine.ts and flow in src/App.tsx. Check late dictation, duplicate commands, paused state and modal state. Fix the transition, add one focused regression, and verify on desktop and phone widths.

## Email failed

Keep the entered question visible. Inspect the real HTTP status and server integration logs without printing secrets or visitor message content. Check configured sender, origin, recipient, server credentials and connector acceptance. Keep the mailto alternative and never claim “sent” without provider acceptance. Do not add another email service automatically.

## Publish failed

Do not create another paid app. Inspect this deployment's build/start/health-check logs. Confirm build output dist/, PORT binding, the correct app root and production secrets. Fix the first concrete failure, then re-publish the same app. Preserve the last working version and report the actual live status.

## Credit stop

Stop all optional generation and polishing. Report current balance, credits spent by phase, recurring publishing fee, and the minimum remaining launch blocker. Do not consume the hosting reserve. Prefer shipping the already-tested core with email draft fallback over adding unrelated features.

## Wispr notes or greeting fail

Inspect the existing focused-field text path before adding any SDK. Test that Aryan's pickup reply field receives focus after arrival and accepts “English” / “हिंदी”. For diary failures, inspect Dialog's post-showModal focus, the data-voice-focus attribute, and src/diary.ts's standalone inserted-command recognition. A diary paragraph containing words such as “close diary later” must remain text. Preserve the visitor's local notes while fixing the UI. Do not connect Flow meeting notes or replace the notebook with a chat bot.

## Visitor diary email fails

Inspect POST /api/diary-email separately from POST /api/questions: the former goes to the consenting visitor, the latter to Aryan. Check DIARY_EMAIL_ENABLED, VITE_DIARY_DELIVERY, exact deployed PUBLIC_ORIGIN and the managed connector response. Preserve notes and offer download; never display “sent” from a client-only click. Do not change recipient routing or add a marketing list. Use mocks for repeated tests and one explicitly authorised real test address.
