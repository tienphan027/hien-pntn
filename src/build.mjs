#!/usr/bin/env node
// Build the CV: data/cv.<lang>.json + src/style.css -> dist/cv-<lang>.html (+ .pdf via headless Chrome)
// Usage: node src/build.mjs [lang] [--no-pdf]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const lang = process.argv.find((a, i) => i > 1 && !a.startsWith("--")) || "vi";
const wantPdf = !process.argv.includes("--no-pdf");

const cv = JSON.parse(readFileSync(resolve(root, `data/cv.${lang}.json`), "utf8"));
const css = readFileSync(resolve(root, "src/style.css"), "utf8");
const L = cv.labels;
const p = cv.person;

// Escape plain text; fields that intentionally carry <b> use `rich()`.
const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const rich = (s = "") => esc(s).replace(/&lt;(\/?)b&gt;/g, "<$1b>");

// Embed the photo so the HTML/PDF is a single self-contained file.
const photoPath = resolve(root, p.photo);
const photo = existsSync(photoPath) ? `data:image/png;base64,${readFileSync(photoPath).toString("base64")}` : "";

const icon = {
  phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
};

const kv = [
  [L.dob, p.dob], [L.gender, p.gender], [L.marital, p.marital], [L.hometown, p.hometown], [L.mobility, p.mobility],
].filter(([, v]) => v);

const html = `<!DOCTYPE html>
<html lang="${cv.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CV – ${esc(p.name)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Noto+Serif:wght@600;700&display=swap" rel="stylesheet">
<style>${css}</style>
</head>
<body>
<div class="page">
  <aside class="side">
    ${photo ? `<img class="photo" src="${photo}" alt="${esc(p.name)}">` : ""}
    <h2>${esc(L.personal)}</h2>
    <ul class="contact">
      <li>${icon.phone}<span>${esc(p.phone)}</span></li>
      <li class="email">${icon.mail}<span>${esc(p.email)}</span></li>
      <li>${icon.pin}<span>${esc(p.location)}</span></li>
    </ul>
    <ul class="kv" style="margin-top:3mm">
      ${kv.map(([k, v]) => `<li><span>${esc(k)}</span><span>${esc(v)}</span></li>`).join("")}
    </ul>

    <h2>${esc(L.competencies)}</h2>
    <ul class="chips">${cv.competencies.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>

    <h2>${esc(L.certifications)}</h2>
    <ul class="chips">${cv.certifications.map((c) => `<li>${esc(c.name)}${c.note ? ` · ${esc(c.note)}` : ""}</li>`).join("")}</ul>

    <h2>${esc(L.strengths)}</h2>
    <ul class="chips">${cv.strengths.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>

    <h2>${esc(L.interests)}</h2>
    <p>${esc(cv.interests)}</p>
  </aside>

  <main class="main">
    <h1 class="name">${esc(p.name)}</h1>
    <p class="title">${esc(p.title)}</p>
    ${p.titleEn ? `<p class="title-en">${esc(p.titleEn)}</p>` : ""}

    <h2>${esc(L.summary)}</h2>
    <p class="summary">${rich(cv.summary)}</p>

    <div class="metrics">
      ${cv.metrics.map((m) => `<div class="metric"><div><div class="v">${esc(m.value)}</div><span class="u">${esc(m.unit)}</span></div><div class="l">${esc(m.label)}</div></div>`).join("")}
    </div>

    <h2>${esc(L.experience)}</h2>
    ${cv.experience.map((e) => `
      <div class="org"><h3>${esc(e.company)}</h3><span class="period">${esc(e.period)}</span></div>
      <div class="unit">${esc(e.unit)}</div>
      <div class="roles">
        ${e.roles.map((r) => `
          <div class="role">
            <div class="role-head"><strong>${esc(r.title)}</strong><span>${esc(r.period)}</span></div>
            <ul>${r.bullets.map((b) => `<li>${rich(b)}</li>`).join("")}</ul>
          </div>`).join("")}
      </div>`).join("")}

    <h2>${esc(L.education)}</h2>
    ${cv.education.map((e) => `
      <div class="edu"><div><strong>${esc(e.school)}</strong><div class="d">${esc(e.degree)}</div></div><span class="period">${esc(e.period)}</span></div>`).join("")}
  </main>
</div>
</body>
</html>`;

mkdirSync(resolve(root, "dist"), { recursive: true });
const htmlOut = resolve(root, `dist/cv-${lang}.html`);
writeFileSync(htmlOut, html);
console.log("HTML ->", htmlOut);

if (wantPdf) {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
  ].filter(Boolean);
  const chrome = candidates.find((c) => existsSync(c));
  if (!chrome) { console.warn("Chrome not found — set CHROME_PATH or open the HTML and Print → Save as PDF."); process.exit(0); }
  const pdfOut = resolve(root, `dist/cv-${lang}.pdf`);
  execFileSync(chrome, [
    "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=8000",
    `--print-to-pdf=${pdfOut}`, pathToFileURL(htmlOut).href,
  ], { stdio: "ignore" });
  console.log("PDF  ->", pdfOut);
}
