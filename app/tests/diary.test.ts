import test from "node:test";
import assert from "node:assert/strict";
import { Readable } from "node:stream";
import { diaryText, isCloseDiaryInsertion, readDiary } from "../src/diary.ts";
import { validateDiary, handleDiaryEmail } from "../scripts/diary-email.mjs";
const note = {
  id: "1",
  stopId: "japan",
  stopTitle: "Japan Pavilion",
  text: "Clear product thinking. Ask about the onboarding research.",
  createdAt: "2026-11-04T00:00:00Z",
};
test("diary keeps user wording, restores notes and refuses corrupt storage", () => {
  assert.deepEqual(readDiary({ getItem: () => JSON.stringify([note]) }), [
    note,
  ]);
  assert.deepEqual(readDiary({ getItem: () => "{bad" }), []);
  assert.ok(diaryText([note]).includes(note.text));
  assert.ok(diaryText([note]).includes("Japan Pavilion"));
});
test("only a standalone inserted close-diary phrase controls the notebook", () => {
  assert.equal(
    isCloseDiaryInsertion("Great project.", "Great project. Close diary"),
    true,
  );
  assert.equal(isCloseDiaryInsertion("", "डायरी बंद करो"), true);
  assert.equal(
    isCloseDiaryInsertion("", "I want to close diary later, after this event."),
    false,
  );
  assert.equal(
    isCloseDiaryInsertion("", "Close diary of yesterday is a good book"),
    false,
  );
});
const body = {
  recipientEmail: "visitor@example.com",
  notes: [{ stopTitle: note.stopTitle, text: note.text }],
  consent: true,
  website: "",
};
const env = {
  DIARY_EMAIL_ENABLED: "true",
  QUESTION_WEBHOOK_URL: "https://example.com/mock-only",
  QUESTION_WEBHOOK_TOKEN: "fixture",
  PUBLIC_ORIGIN: "https://city.example",
};
let seq = 0;
async function send(
  data: any = body,
  overrides: any = {},
  fetcher: any = async () => ({ ok: true }),
) {
  const req: any = Readable.from([JSON.stringify(data)]);
  req.method = "POST";
  req.headers = {
    origin: env.PUBLIC_ORIGIN,
    "content-type": "application/json",
  };
  req.socket = { remoteAddress: "diary-" + seq++ };
  Object.assign(req, overrides);
  let code = 0,
    result: any;
  const res: any = {
    writeHead(n: number) {
      code = n;
    },
    end(text: string) {
      result = JSON.parse(text);
    },
  };
  await handleDiaryEmail(req, res, { env: overrides.env || env, fetcher });
  return { code, result };
}
test("diary delivery validates recipient, consent and note limits", () => {
  assert.equal(validateDiary(body), null);
  assert.ok(validateDiary({ ...body, consent: false }));
  assert.ok(validateDiary({ ...body, recipientEmail: "bad" }));
  assert.ok(validateDiary({ ...body, notes: [] }));
  assert.ok(
    validateDiary({
      ...body,
      notes: [{ stopTitle: "Tokyo", text: "x".repeat(2001) }],
    }),
  );
  assert.ok(validateDiary({ ...body, website: "bot" }));
});
test("diary delivery is disabled before setup and blocks wrong origins", async () => {
  let calls = 0;
  assert.equal(
    (
      await send(body, { env: {} }, async () => {
        calls++;
        return { ok: true };
      })
    ).code,
    503,
  );
  assert.equal(calls, 0);
  assert.equal(
    (
      await send(body, {
        headers: {
          origin: "https://wrong.example",
          "content-type": "application/json",
        },
      })
    ).code,
    403,
  );
});
test("diary is delivered only to the consenting visitor, never to the portfolio owner", async () => {
  let payload: any;
  const result = await send(body, {}, async (_: any, options: any) => {
    payload = JSON.parse(options.body);
    return { ok: true };
  });
  assert.equal(result.code, 202);
  assert.equal(result.result.status, "accepted");
  assert.equal(payload.to, "visitor@example.com");
  assert.ok(payload.text.includes(note.text));
  assert.equal(payload.subject, "My D’aM City travel diary");
  assert.equal(payload.cc, undefined);
  assert.equal(payload.bcc, undefined);
});
test("provider errors are honest and recipient requests are throttled", async () => {
  assert.equal(
    (
      await send(
        { ...body, recipientEmail: "rejected@example.com" },
        {},
        async () => ({ ok: false }),
      )
    ).code,
    502,
  );
  assert.equal(
    (
      await send(
        { ...body, recipientEmail: "timeout@example.com" },
        {},
        async () => {
          throw Error("timeout");
        },
      )
    ).code,
    502,
  );
  const repeat = { ...body, recipientEmail: "repeat@example.com" };
  assert.equal((await send(repeat)).code, 202);
  assert.equal((await send(repeat)).code, 202);
  assert.equal((await send(repeat)).code, 429);
});
