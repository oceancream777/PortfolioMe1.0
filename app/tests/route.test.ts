import test from "node:test";
import assert from "node:assert/strict";
import {
  entrance,
  roadPath,
  roadsX,
  roadsZ,
  worldStops,
} from "../src/world.ts";
import { milestones } from "../src/data.ts";
import { parseCommand } from "../src/engine.ts";
test("all fifteen portfolio chapters have a roadside world location", () => {
  for (const m of milestones) assert.ok(worldStops.find((s) => s.id === m.id));
  assert.equal(milestones.length, 15);
});
test("every route segment stays on a main road and never crosses a building", () => {
  let start = { x: 0, z: 65 };
  const order = [
    "campus",
    "buildathon",
    "case",
    "arena",
    "princeton",
    "japan",
    "bank",
    "growth",
    "loan",
    "merchant",
    "recovery",
    "risk",
    "dubai",
    "convention",
    "credentials",
    "press",
    "finale",
  ];
  for (const id of order) {
    for (const end of roadPath(start.x, start.z, id)) {
      for (let i = 0; i <= 20; i++) {
        const x = start.x + ((end.x - start.x) * i) / 20,
          z = start.z + ((end.z - start.z) * i) / 20;
        assert.ok(
          roadsX.some((rx) => Math.abs(x - rx) <= 4.5) ||
            roadsZ.some((rz) => Math.abs(z - rz) <= 4),
          id + " leaves the road",
        );
        for (const s of worldStops)
          assert.ok(
            Math.abs(x - s.x) >= 6.5 || Math.abs(z - s.z) >= 5.5,
            id + " crosses " + s.id,
          );
      }
      start = end;
    }
    assert.deepEqual(start, entrance(id));
  }
});
test("requested Hindi and Hinglish stop / skip commands are exact and safe", () => {
  for (const text of [
    "रुको भैया",
    "इधर रुक जा भैया",
    "Ruko bhaiya",
    "ruk ja bhaiya",
  ])
    assert.equal(parseCommand(text), "stop");
  for (const text of ["चलो भैया", "Chalo bhaiya"])
    assert.equal(parseCommand(text), "next");
  assert.equal(parseCommand("Do not stop here"), null);
});

test("English is fully supported as the default command language", () => {
  for (const text of ["Stop here", "Pause", "Pause the ride", "Please stop"])
    assert.equal(parseCommand(text), "stop");
  for (const text of [
    "Continue",
    "Skip this event",
    "Resume",
    "Next event",
    "Keep going",
  ])
    assert.equal(parseCommand(text), "next");
  assert.equal(parseCommand("Do not skip this event"), null);
});
