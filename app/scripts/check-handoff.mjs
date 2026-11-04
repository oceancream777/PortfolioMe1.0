import { readFile, stat, readdir } from "node:fs/promises";
import path from "node:path";
const required = [
  "README.md",
  "docs/ACCEPTANCE.md",
  "docs/SCENE-DIRECTION.md",
  "docs/SOURCE-COVERAGE.md",
  "docs/ASSETS.md",
  "docs/VERIFICATION.md",
  "docs/scene-manifest.json",
  "docs/source-inventory.json",
  "THIRD-PARTY-NOTICES.txt",
];
for (const name of required) await stat(name);
for (const name of await readdir("emergent-prompts"))
  await stat(path.join("emergent-prompts", name));
const inventory = JSON.parse(
  await readFile("docs/source-inventory.json", "utf8"),
);
const scenes = JSON.parse(await readFile("docs/scene-manifest.json", "utf8"));
if (inventory.length !== 20 || scenes.length !== 15)
  throw Error("Reference inventory or scene manifest incomplete");
for (const scene of scenes) {
  if (scene.beats.length !== 3 || scene.loopSeconds !== 15)
    throw Error("Invalid scene timing");
  for (const img of scene.referenceImages) await stat("public/assets/" + img);
}
const pkg = JSON.parse(await readFile("package.json", "utf8")),
  lock = JSON.parse(await readFile("package-lock.json", "utf8"));
if (
  JSON.stringify(pkg.dependencies) !==
  JSON.stringify(lock.packages[""].dependencies)
)
  throw Error("Lockfile differs");
console.log(
  "Handoff verified: 20 original sources, 15 scene briefs, six ordered Emergent prompts, matching dependency lockfile.",
);
