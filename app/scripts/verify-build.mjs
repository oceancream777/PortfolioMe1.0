import { readFile, stat, readdir } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { milestones, groups, route } from "../src/data.ts";
const failures = [];
const ids = new Set();
for (const m of milestones) {
  if (ids.has(m.id)) failures.push("Duplicate " + m.id);
  ids.add(m.id);
  for (const f of ["title", "role", "date", "summary", "problem", "caveat"])
    if (!m[f]) failures.push(m.id + " missing " + f);
  if (!m.sources.length) failures.push("No source " + m.id);
  for (const p of m.photos) {
    try {
      await stat("dist/assets/" + p);
    } catch {
      failures.push("Missing " + p);
    }
  }
  await stat(`dist/case-studies/${m.id}.html`);
}
for (const [g, members] of Object.entries(groups)) {
  if (!route.includes(g)) failures.push("Invalid group " + g);
  for (const m of members)
    if (!ids.has(m)) failures.push("Invalid branch " + m);
}
let bytes = 0;
for (const f of await readdir("dist/assets")) {
  if (/\.(js|css)$/.test(f))
    bytes += gzipSync(await readFile("dist/assets/" + f)).length;
}
if (bytes > 300000) failures.push("Initial JS+CSS exceeds 300KB gzip");
async function walk(dir) {
  let all = [];
  for (const f of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    all.push(...(f.isDirectory() ? await walk(p) : [p]));
  }
  return all;
}
const files = await walk("dist");
for (const file of files.filter((f) => f.endsWith(".html"))) {
  const html = await readFile(file, "utf8");
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    try {
      await stat("dist" + (url === "/" ? "/index.html" : url));
    } catch {
      failures.push(`Broken local link ${url} in ${file}`);
    }
  }
}
if (files.some((f) => /Vision\.pdf|\/Bike\/|\.env|SKILL\.md/.test(f)))
  failures.push("Private/reference file in output");
console.log(
  JSON.stringify(
    {
      milestones: ids.size,
      files: files.length,
      initialCodeGzipBytes: bytes,
      failures,
    },
    null,
    2,
  ),
);
if (failures.length) process.exit(1);
