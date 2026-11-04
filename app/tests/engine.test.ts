import test from "node:test";
import assert from "node:assert/strict";
import {
  initialState,
  reducer,
  parseCommand,
  normalize,
} from "../src/engine.ts";
import { route, milestones, groups } from "../src/data.ts";
function driving() {
  return reducer(
    reducer(reducer(initialState, { type: "BOOK", now: 0 }), {
      type: "ACCEPT",
      now: 10,
    }),
    { type: "BOARD", now: 20 },
  );
}
test("booking is skippable; stops at 4.8s beat the automatic boundary", () => {
  const s = reducer(driving(), { type: "STOP", now: 4820 });
  assert.equal(s.phase, "stopped");
  assert.equal(reducer(s, { type: "TICK", now: 5200 }).index, 0);
});
test("late dictation reopens passed district", () => {
  let s = reducer(driving(), { type: "TICK", now: 5020 });
  assert.equal(s.index, 1);
  s = reducer(s, { type: "STOP", now: 5300 });
  assert.equal(s.index, 0);
  assert.equal(s.phase, "stopped");
});
test("continue does not double advance within 500ms", () => {
  let s = reducer(driving(), { type: "STOP", now: 1000 });
  s = reducer(s, { type: "NEXT", now: 1200 });
  assert.equal(s.index, 1);
  assert.equal(reducer(s, { type: "NEXT", now: 1350 }).index, 1);
});
test("all branches return to next boulevard node", () => {
  for (const g of Object.keys(groups)) {
    let s = reducer(initialState, {
      type: "JUMP",
      index: route.indexOf(g),
      now: 1000,
    });
    for (const branch of groups[g]) {
      s = reducer(s, { type: "BRANCH", branch, now: 2000 });
      assert.equal(s.branch, branch);
    }
    const next = reducer(s, { type: "NEXT", now: 3000 });
    assert.equal(next.index, route.indexOf(g) + 1);
    assert.equal(next.branch, null);
  }
});
test("invalid branch never changes state", () => {
  const s = driving();
  assert.deepEqual(
    reducer(s, { type: "BRANCH", branch: "bank", now: 1000 }),
    s,
  );
});
test("drive-by route reaches finale without trapping", () => {
  let s = driving();
  for (let i = 0; i < 20; i++)
    s = reducer(s, { type: "TICK", now: 10000 + i * 10000 });
  assert.equal(s.phase, "finale");
  assert.equal(s.index, route.length - 1);
});
test("command variants and unknown input are conservative", () => {
  for (const s of [
    "IDHAR RUKO!",
    "Aryan bhaiya, idhar ruko.",
    "idar ruko",
    "इधर रुको",
  ])
    assert.equal(parseCommand(s), "stop");
  assert.equal(
    parseCommand("Do not stop here"),
    "unknown" === "yes" ? "stop" : null,
  );
  assert.equal(parseCommand("Chalo"), "next");
  assert.equal(parseCommand("<script>alert(1)</script>"), null);
  assert.equal(normalize("Let’s go!"), "lets go");
});
test("every milestone has provenance, narrative and sources", () => {
  assert.equal(new Set(milestones.map((m) => m.id)).size, milestones.length);
  for (const m of milestones) {
    assert.equal(m.beats.length, 3);
    assert.ok(m.sources.length);
    assert.ok(m.caveat);
    assert.ok(m.outcomes.length);
  }
});
