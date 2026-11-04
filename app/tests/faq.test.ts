import test from "node:test";
import assert from "node:assert/strict";
import { faqs, matchFAQ } from "../src/faq.ts";
import { getMilestone } from "../src/data.ts";
test("every curated FAQ has a valid source", () => {
  assert.ok(faqs.length >= 20);
  for (const f of faqs) {
    assert.ok(getMilestone(f.proof));
    assert.equal(matchFAQ(f.q)?.q, f.q);
  }
});
test("unknown and ambiguous questions never fabricate answers", () => {
  assert.equal(matchFAQ("What is your passport number?"), null);
  assert.equal(matchFAQ("What is your Dubai salary?"), null);
  assert.equal(matchFAQ("What is the weather in Tokyo?"), null);
  assert.equal(matchFAQ("Tell me about RecovPilot")?.proof, "recovery");
  assert.equal(matchFAQ(""), null);
  assert.equal(matchFAQ("x"), null);
});
