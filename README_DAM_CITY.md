# D’aM City passenger simulator

The new interactive portfolio is in **app/**. The repository root still contains the earlier portfolio; import the **app** application root into Emergent.

Start with [app/emergent-prompts/00-START-HERE.md](app/emergent-prompts/00-START-HERE.md), then paste the comprehensive [import brief](app/emergent-prompts/01-IMPORT-AND-VERIFY.md).

The new version includes 15 live 3D memories, the same Aryan character as driver and memory protagonist, Wispr Flow English/Hindi onboarding, automatic road travel, stop/skip commands, a personal dictated diary, press-conference Q&A and prepared email adapters for questions and visitor diaries. See app/docs/VERIFICATION.md for tested behavior and remaining account-side deployment work.

```sh
cd app
npm ci
npm run check
npm start
```

Do not merge or deploy the legacy root automatically. This release branch is prepared for review and Emergent import.
