import { cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
// Create a clean source directory ready for GitHub upload. No credentials, caches or legacy repo files.
const output = path.resolve("release/source");
await mkdir(output, { recursive: true });
const roots = [
  "src",
  "public",
  "scripts",
  "tests",
  "docs",
  "emergent-prompts",
  ".github",
];
const files = [
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "vite.config.ts",
  "playwright.config.ts",
  "index.html",
  "README.md",
  "THIRD-PARTY-NOTICES.txt",
  ".env.example",
  ".gitignore",
];
for (const name of [...roots, ...files])
  await cp(name, path.join(output, name), { recursive: true });
const manifest = [];
async function walk(dir) {
  for (const file of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, file.name);
    if (file.isDirectory()) await walk(full);
    else
      manifest.push({
        path: path.relative(output, full),
        sha256: createHash("sha256")
          .update(await readFile(full))
          .digest("hex"),
      });
  }
}
await walk(output);
await writeFile(
  "release/source-sha256.json",
  JSON.stringify(manifest, null, 2) + "\n",
);
console.log(`Prepared ${manifest.length} source files in release/source.`);
