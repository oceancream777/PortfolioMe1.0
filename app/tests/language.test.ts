import test from "node:test";
import assert from "node:assert/strict";
import { parseLanguageReply, driverLines } from "../src/language.ts";
import { milestones } from "../src/data.ts";
test("spoken language choices accept English, Hindi and Devanagari replies", () => {
  for (const x of [
    "English",
    "English please",
    "I am comfortable in English",
    "अंग्रेज़ी",
  ])
    assert.equal(parseLanguageReply(x), "en");
  for (const x of ["Hindi", "I prefer Hindi", "हिंदी", "हिन्दी में"])
    assert.equal(parseLanguageReply(x), "hi");
  for (const x of ["not Hindi", "English or Hindi", "maybe later", ""])
    assert.equal(parseLanguageReply(x), null);
});
test("every memory has driver dialogue in both preferred languages", () => {
  for (const m of milestones) {
    assert.ok(driverLines[m.id]?.en);
    assert.ok(driverLines[m.id]?.hi);
  }
});
