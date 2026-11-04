import test from "node:test";
import assert from "node:assert/strict";
import { Readable } from "node:stream";
import { validateQuestion, handleQuestion } from "../scripts/questions.mjs";
const body = {
  question: "Can we discuss a project?",
  replyEmail: "hello@example.com",
  consent: true,
  website: "",
};
const env = {
  QUESTIONS_ENABLED: "true",
  QUESTION_WEBHOOK_URL: "https://example.com/test-only",
  QUESTION_WEBHOOK_TOKEN: "test-fixture",
  PUBLIC_ORIGIN: "https://city.example",
};
let ip = 0;
async function request(
  data = JSON.stringify(body),
  overrides: any = {},
  fetcher: any = async () => ({ ok: true }),
) {
  let code = 0,
    result: any;
  const req: any = Readable.from([data]);
  req.method = "POST";
  req.headers = {
    origin: env.PUBLIC_ORIGIN,
    "content-type": "application/json",
  };
  req.socket = { remoteAddress: "unit-" + ip++ };
  Object.assign(req, overrides);
  const res: any = {
    writeHead(s: number) {
      code = s;
    },
    end(s: string) {
      result = JSON.parse(s);
    },
  };
  await handleQuestion(req, res, { env: overrides.env || env, fetcher });
  return { code, result };
}
test("email validation requires explicit consent and bounded text", () => {
  assert.equal(validateQuestion(body), null);
  assert.ok(validateQuestion({ ...body, consent: false }));
  assert.ok(validateQuestion({ ...body, question: "a".repeat(1001) }));
  assert.ok(validateQuestion({ ...body, replyEmail: "bad" }));
  assert.ok(validateQuestion({ ...body, website: "bot" }));
});
test("disabled relay never invokes provider", async () => {
  let called = false;
  const r = await request(undefined, { env: {} }, async () => {
    called = true;
  });
  assert.equal(r.code, 503);
  assert.equal(called, false);
});
test("relay blocks other origins, malformed input and oversized requests", async () => {
  assert.equal(
    (
      await request(undefined, {
        headers: {
          origin: "https://other.example",
          "content-type": "application/json",
        },
      })
    ).code,
    403,
  );
  assert.equal((await request("{bad")).code, 400);
  assert.equal((await request("a".repeat(9000))).code, 413);
});
test("acceptance is truthful and payload never selects a recipient", async () => {
  let sent: any;
  const r = await request(
    JSON.stringify({ ...body, to: "attacker@example.com" }),
    {},
    async (_: any, options: any) => {
      sent = JSON.parse(options.body);
      return { ok: true };
    },
  );
  assert.equal(r.code, 202);
  assert.equal(r.result.status, "accepted");
  assert.equal(sent.to, "aryanyatreekmahanta@gmail.com");
  assert.equal(sent.question, body.question);
  assert.equal(
    (await request(undefined, {}, async () => ({ ok: false }))).code,
    502,
  );
  assert.equal(
    (
      await request(undefined, {}, async () => {
        throw Error("offline");
      })
    ).code,
    502,
  );
});
test("relay rate limits repeated submissions", async () => {
  const overrides = { socket: { remoteAddress: "repeat-client" } };
  for (let i = 0; i < 3; i++)
    assert.equal((await request(undefined, overrides)).code, 202);
  assert.equal((await request(undefined, overrides)).code, 429);
});
