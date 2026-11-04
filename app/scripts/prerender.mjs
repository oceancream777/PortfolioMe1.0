import { mkdir, writeFile, readFile } from "node:fs/promises";
import { milestones, sources, skills, email, links } from "../src/data.ts";
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const css = `body{max-width:920px;margin:auto;padding:32px 22px;background:#f7f4ed;color:#294536;font:16px/1.8 system-ui,sans-serif}h1,h2{font-family:Georgia,serif;line-height:1.2}h1{font-size:46px}h2{font-size:30px}a{color:#205d4d}nav{display:flex;gap:24px;flex-wrap:wrap;border-bottom:1px solid #cbd4c0;padding-bottom:20px}section,article{padding:25px 0;border-bottom:1px solid #d1d8c5}small{color:#65765d}img{max-width:100%;max-height:450px;object-fit:contain}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.7 monospace}.note{background:#e8eddf;padding:20px}li{margin-bottom:8px}@media(max-width:500px){h1{font-size:36px}}`;
const shell = (title, body) =>
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(title)} — Aryan Mahanta’s source-backed portfolio."><title>${esc(title)} — D’aM City</title><link rel="stylesheet" href="/text.css"><link rel="icon" href="/favicon.svg"></head><body><nav><a href="/">D’aM City ride</a><a href="/work.html">Actual work</a><a href="/sources.html">Original sources</a><a href="mailto:${email}">Contact</a></nav><main>${body}</main><footer><p>All three supplied resume versions are retained. Source-reported claims are not independently audited.</p><a href="/story.html">Story, source context & privacy</a></footer></body></html>`;
const list = (a) => `<ul>${a.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>`;
await mkdir("dist/case-studies", { recursive: true });
await writeFile("dist/text.css", css);
for (const m of milestones) {
  await writeFile(
    `dist/case-studies/${m.id}.html`,
    shell(
      m.title,
      `<article><small>${esc(m.category)} · ${esc(m.date)}</small><h1>${esc(m.title)}</h1><p>${esc(m.role)}</p><p>${esc(m.summary)}</p><h2>Problem</h2><p>${esc(m.problem)}</p><h2>Contribution</h2>${list(m.actions)}<h2>Source-reported outcomes</h2>${list(m.outcomes)}<p class="note">${esc(m.caveat)}</p><h2>Methods</h2><p>${m.tools.map(esc).join(" · ")}</p><h2>Evidence</h2>${list(m.sources.map((s) => sources[s].label))}${m.sources.map((s) => `<p><a href="${sources[s].file}">${sources[s].label}</a></p>`).join("")}${(m.links || []).map((l) => `<p><a href="${esc(l.url)}">${esc(l.label)}</a></p>`).join("")}${m.photos.map((p) => `<p><a href="/assets/${p}"><img src="/assets/${p}" loading="lazy" alt="Owner-supplied ${esc(m.district)} reference image"></a></p>`).join("")}<a href="/#story/${m.id}">Open interactive evidence card</a></article>`,
    ),
  );
}
await writeFile(
  "dist/work.html",
  shell(
    "Actual work",
    `<h1>Aryan Mahanta</h1><p>Product, finance & applied AI · Assam, India · Open to relocate</p><p><a href="${links.github}">GitHub</a> · <a href="${links.linkedin}">LinkedIn</a> · <a href="mailto:${email}">Email</a></p>${milestones.map((m) => `<article><small>${esc(m.date)}</small><h2><a href="/case-studies/${m.id}.html">${esc(m.title)}</a></h2><p>${esc(m.role)}</p><p>${esc(m.summary)}</p></article>`).join("")}<section><h2>Skills & tools</h2>${Object.entries(
      skills,
    )
      .map(([k, v]) => `<h3>${esc(k)}</h3><p>${v.map(esc).join(" · ")}</p>`)
      .join("")}</section>`,
  ),
);
const transcripts = JSON.parse(
  await readFile("public/evidence/resume-transcripts.json", "utf8"),
);
await writeFile(
  "dist/sources.html",
  shell(
    "Complete resume source library",
    `<h1>The source library</h1><p>Every supplied resume is available unchanged as a PDF. Text below is extracted for accessibility; the PDFs are authoritative for layout and exact wording.</p>${Object.entries(
      transcripts,
    )
      .map(
        ([id, text]) =>
          `<section><h2>${sources[id].label}</h2><a href="${sources[id].file}">Open original PDF</a><pre>${esc(text)}</pre></section>`,
      )
      .join("")}`,
  ),
);
await writeFile(
  "dist/story.html",
  shell(
    "About the story",
    `<h1>A fictional city. Real source material.</h1><p>D’aM City is Aryan Mahanta’s professional memory map. It follows the owner’s Vision.pdf and the supplied product, hybrid and consulting resumes.</p><p>The owner’s PRD describes E-Cell anchoring, an interactive research-department skit and buildathon hosting. Dates and detailed event records were not supplied. The animations depict original fictional composites, not recorded historical events.</p><p>All resume variants are retained at the owner’s request. Disputed dates, roles and placements appear with source labels. Projections, pilot reports and simulations are differentiated from independently measured results. Institutions are not represented as sponsors of this website.</p><p>The owner also supplied the campus case-competition and DIFC company-project headlines during the build. Their scenes use fictional staging around that context; unprovided achievements and business outcomes are not invented.</p><h2>Privacy</h2><p>No account, analytics, visitor database or payment processing. Route progress and personal travel-diary notes are saved locally and clearable from Settings. Diary notes can be exported or, after connector setup and consent, emailed to the visitor’s chosen address. Questions remain in memory; email drafts open your own email client only on request. If configured by the owner, an optional email connector transmits the question and reply address only after explicit consent. Wispr Flow and optional browser dictation process audio under their respective provider policies. The site receives text and stores no audio.</p><h2>Artwork</h2><p>Original generated city, avatar and vehicle artwork, with a shared photo-informed Three.js character rig and live procedural roadside animation. The film vehicle reference is not included in the public site. Personal photos and credentials are supplied by the owner. Photo context is limited to what the source material supports.</p><p><a href="/sources.html">View all three original resume sources</a></p>`,
  ),
);
await writeFile("dist/robots.txt", "User-agent: *\nAllow: /\n");
console.log(
  `Prerendered ${milestones.length} case studies + work, sources and story pages.`,
);
