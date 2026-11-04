# Start here — from this finished codebase to Emergent

## Your code is already on GitHub

- Repository: https://github.com/oceancream777/PortfolioMe1.0
- Release branch: **codex/dam-city-memory-lane**
- Application directory: **app/**
- Browse the code: https://github.com/oceancream777/PortfolioMe1.0/tree/codex/dam-city-memory-lane/app
- This branch adds the new simulator separately. The repository root contains the older portfolio; do not import that as the app.

Use the existing release branch below; you do **not** need to create another repository or upload the ZIP unless GitHub import is unavailable.

## The shortest route

1. Select the repository and release branch above. Tell Emergent that **app/** is the application root, with package.json named dam-city. If the import UI cannot select a subfolder, import the branch and instruct Emergent to work from app/.
2. In Emergent, create a **new web-app job** and choose its GitHub import option. Connect `oceancream777`, authorise the chosen repository, and select the release branch. Do not start from an empty app-generation prompt and hope it finds the code later.
3. Set the actual per-run credit limit in Emergent before sending each prompt. Keep Maxx / high-effort modes off unless a demonstrated blocker needs them.
4. Paste `01-IMPORT-AND-VERIFY.md`. Inspect its output and the preview.
5. Use `02-BOUNDED-POLISH.md` only for concrete remaining issues. If the imported preview works, skip this prompt and save the credits.
6. Paste `03-EMAIL-INTEGRATION.md`; use the included email connector. Add secrets via the platform's Secrets UI, never into chat or GitHub.
7. Paste `04-PUBLISH.md`. Review the displayed recurring price and publish **one** production app. Verify the live URL and save the final source back to GitHub.
8. Use `05-RECOVERY.md` only for a named failure. Never rerun the full build prompt as a repair strategy.

## Credit envelope: 300 total

This is a spending plan, not a prediction of token cost:

- **100 reserved for hosting.** At a displayed 50-credit monthly tier, this covers two monthly charges. If the account offers a different price, recompute before publishing. Do not spend this reserve on generation.
- **25 maximum for import and adapting the runtime.** Start with a 10-credit run cap; renew only after inspecting the result.
- **55 maximum for demonstrated visual/interaction fixes.** Up to five focused runs of at most 10 credits, plus a 5-credit final check. Skip unused work.
- **30 maximum for email integration and delivery validation.** Three runs of at most 10 credits.
- **40 maximum for hosted QA and release preparation.** Four runs of at most 10 credits.
- **50 contingency.** Do not consume automatically. Use only for an identified blocker and preserve the hosting reserve.

The sum is 300. Your account may already have spent credits; start from its current balance, not this nominal total. Publishing is recurring, and email actions may consume integration credits or a provider quota. Do not enable runtime LLMs, media generation, paid analytics, databases or multiple apps for this portfolio.

A prompt cannot enforce a billing cap by itself. The account's per-run limit and the owner's balance checks are the enforcement mechanism. If the UI does not provide the expected limit, stop and confirm the account's controls before running a long task.

## GitHub preparation, if a release branch is not already supplied

Use GitHub's browser UI to create a new repository, suggested name `dam-city`, then upload the files **inside the app folder**. Include `src/`, `public/`, `scripts/`, `tests/`, `docs/`, `emergent-prompts/`, package files and config files. Exclude `node_modules`, `dist`, `.env`, screenshots and test reports. The code bundle ZIP is an alternative handoff artifact, but GitHub import is preferred.

If using Git locally from the app directory:

```sh
git init -b main
git add .
git commit -m "Build D’aM City passenger portfolio"
git remote add origin https://github.com/oceancream777/dam-city.git
git push -u origin main
```

Create the empty repository first. Do not run `remote add` inside the parent legacy portfolio repository. Do not stage the parent directory's deleted or unrelated files. If an origin already exists, inspect `git remote -v` and use the intended repository rather than overwriting it.

## Quick commands for the imported app

Run from the directory containing package.json:

```sh
npm ci
npm run check
npm start
```

Build command: `npm run build`. Static publish folder: `dist`. Server start: `npm start`. Use the platform-provided `PORT`; no database migration is required. In a second terminal, `npm run test:e2e -- --workers=1` checks the running preview after Chromium is installed. For a separate preview URL use `TEST_URL=https://your-preview.example npm run test:e2e -- --workers=1` (replace the URL).

Default email mode needs no secrets. Prompt 3 activates the existing server contract only after the connector is configured. A static-only host cannot run that email endpoint; choose the supported full-stack runtime for direct email delivery.

## What import means

GitHub stores source. Emergent imports/builds/hosts it. This is not a video stream from GitHub and needs no bridge API. Official documentation says existing-code import is available at **new-job creation**; it does not promise continuous mid-job GitHub pull/sync. Use Emergent's Save to GitHub for the final version, verify the branch and commit, and make later updates in one chosen source of truth.

## Before pressing Publish

- The actual imported files match this app, not the earlier legacy portfolio.
- `npm run check` passes and the passenger route is visible.
- The city has no manual steering or visitor avatar.
- Aryan asks English/Hindi before boarding; Wispr Flow text selects the language and boarding starts automatically.
- English Stop / Continue and Hindi Ruko / Chalo work from committed text.
- Every source PDF and direct case-study page resolves.
- Email sends only after consent, with truthful accepted/failed status.
- The publishing panel price fits the reserved credits.
- Save the current GitHub commit and production version for rollback.

## Official references, checked 4 November 2026

- Import rules: https://help.emergent.sh/faqs
- GitHub connection / Save to GitHub: https://help.emergent.sh/github-integration
- Publishing and recurring costs: https://help.emergent.sh/put-your-app-live
- Shared credit usage / integration charges: https://help.emergent.sh/managing-credit-usage
- Connectors and secret handling: https://help.emergent.sh/connect-your-tools
- Current integration catalogue (managed Resend described): https://help.emergent.sh/key-integrations-catalogue
- Wispr Flow focused-field dictation: https://docs.wisprflow.ai/articles/6409258247-flow-bubble-requirements

Vendor documentation and account UI can differ. Use the account's currently displayed cost and supported integration recipe. No “error-proof” guarantee is possible for third-party account settings; these checkpoints are designed to stop avoidable credit burn.
