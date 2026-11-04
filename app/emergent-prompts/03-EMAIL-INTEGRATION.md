# Prompt 3 — connect the existing unanswered-question form

Set a 10-credit run cap. Expected: one email integration serving two existing flows: questions to Aryan and personal diaries to visitors.

---

Connect D’aM City's existing press-conference unanswered-question form to my available Emergent email integration. My recipient is aryanyatreekmahanta@gmail.com. Inspect the current account's connector catalogue and official playbook; prefer its managed Resend/email option if available. Do not assume a connector grants free unlimited delivery. Tell me the actual recurring/per-action limits shown before enabling it.

Existing contract:
- Frontend: src/question-client.ts submits POST /api/questions with {question, replyEmail, consent, website}.
- question: trimmed 3–1000 characters; replyEmail optional; consent must be true; website is an anti-bot honeypot and must be empty.
- Default mode is a mailto draft and never claims to send.
- Server adapter: scripts/questions.mjs. Disabled unless QUESTIONS_ENABLED=true. It includes origin validation, bounded body size, timeout and per-instance rate limiting (3 requests/IP/hour). For multiple instances, replace the limiter with a shared supported store without retaining message text in analytics.
- The generic webhook adapter is a prepared integration seam. The managed connector may require its own SDK/server action instead of a webhook. Adapt ONLY the outbound-delivery portion to the documented connector API; do not invent an endpoint.
- Success response is HTTP 202 {"status":"accepted"} only after the provider confirms acceptance. This means accepted for delivery, not guaranteed inbox arrival. Failures return 4xx/5xx and preserve the visitor's question.

Tasks:
1. Inspect the connector's supported server-side method and configure it for this web app.
2. Put credentials in Emergent Secrets, never chat, source files, GitHub, VITE_* variables or the frontend bundle. If a verified sender/domain is required, tell me the exact setup step; keep the draft fallback while it is pending.
3. Wire the existing POST contract to the integration. Set PUBLIC_ORIGIN to the actual production origin and the server recipient above. For preview use its own exact origin configuration. Keep same-origin policy.
4. Only after server setup works, set VITE_QUESTION_DELIVERY=server and rebuild. QUESTIONS_ENABLED=true must also be set server-side. Keep the draft fallback visible for failures.
5. Ensure consent wording accurately describes direct email sending and optional reply address. Disable duplicate submission while a request is pending.
6. Test empty/oversized inputs, missing consent, forged origin, invalid email, rate limit, connector timeout and provider rejection using mocks first. One clearly marked test email to my address is authorised for delivery validation. Do not send additional test emails in a loop.
7. Report the provider message/acceptance ID and ask me to verify inbox arrival. Do not claim receipt based only on a successful API response.

Do not add visitor login, newsletters, CRM, mailing lists, user accounts, public question feeds or live LLM replies. Stop after integration status and remaining setup requirements are clear. Keep all work within this run's credit cap and the 300-credit project ceiling.

SECOND REQUIRED FLOW — VISITOR DIARY DELIVERY

Wire the prepared scripts/diary-email.mjs and farewell form in src/TravelDiary.tsx to the same managed email connector. POST /api/diary-email accepts {recipientEmail, notes:[{stopTitle,text}], consent:true, website:""}. Recipient is the visitor's validated address, not Aryan's address; do not CC/BCC Aryan or save notes to CRM/analytics. The subject is fixed: “My D’aM City travel diary”. Preserve the visitor's words as plain text, including Hindi. If rendering HTML, escape all note content and titles.

Limits: 1–40 nonempty notes, 2,000 characters per note, 20,000 total text characters, 160 characters per stop title, 96 KiB request body. Require exact allowed origin, explicit consent, empty honeypot and server-side recipient validation. Existing adapter limits three requests per IP/hour and two per recipient/hour. On this host use a trustworthy client-IP source and shared limiter if needed; never trust arbitrary forwarded headers. No public arbitrary-subject or arbitrary-template email relay.

Set DIARY_EMAIL_ENABLED=true server-side and VITE_DIARY_DELIVERY=server only after delivery is configured. The prepared generic webhook uses QUESTION_WEBHOOK_URL and QUESTION_WEBHOOK_TOKEN shared with the question route; a managed connector can replace both outbound calls with its supported SDK. Do not expose tokens to the client. Success is HTTP202 {"status":"accepted"} only after provider confirmation, never a claim of inbox receipt. Preserve local notes and export on any failure.

Mock-test recipient, consent, invalid/oversized notes, wrong origin, throttle and provider failures. For the diary live test use an email address I explicitly supply for that test (my own address is acceptable); do not send to example addresses or invented visitors. Send at most one diary test. Have me verify the complete note text arrives. Keep the combined two-flow integration within the existing 30-credit email allocation; do not add another provider or app.
