#!/usr/bin/env node
// Checks every palette in palettes.data.mjs against the skill's own limits and writes
//   skills/three-color-rule/palettes.md   (what the skill reads)
//   demo/palettes.html                    (a page to look at them)
// Run: node tools/build-palettes.mjs        It writes nothing if a palette fails.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { groups } from './palettes.data.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (hex) => { const [r, g, b] = rgb(hex).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const oklch = (hex) => {
  const [R, G, B] = rgb(hex).map(lin);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const b = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  let H = (Math.atan2(b, a) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { L, C: Math.hypot(a, b), H };
};
const mix = (a, b, t) => '#' + rgb(a).map((c, i) => Math.round((c * (1 - t) + rgb(b)[i] * t) * 255).toString(16).padStart(2, '0')).join('');
const hueGap = (a, b) => { const d = Math.abs(a - b); return Math.min(d, 360 - d); };

const errors = [];
const all = [];
let n = 0;
for (const g of groups) {
  for (const p of g.palettes) {
    n++;
    p.n = n;
    p.group = g.name;
    for (const k of ['bg', 'ink', 'brand', 'brandInk', 'spark', 'sparkInk']) {
      if (!/^#[0-9a-f]{6}$/.test(p[k] || '')) errors.push(`${n} ${p.name}: ${k} is not a 6-digit lowercase hex`);
    }
    // Muted text: the lightest mix of ink into the background that still reads at 5:1.
    p.muted = p.ink;
    for (let t = 0.5; t >= 0; t -= 0.02) { const m = mix(p.ink, p.bg, t); if (contrast(m, p.bg) >= 5) { p.muted = m; break; } }
    p.surface = mix(p.bg, p.ink, 0.05);
    p.line = mix(p.bg, p.ink, 0.16);
    const b = oklch(p.brand), s = oklch(p.spark);
    p.gap = Math.round(hueGap(b.H, s.H));
    p.r = {
      ink: contrast(p.ink, p.bg), muted: contrast(p.muted, p.bg), brandText: contrast(p.brand, p.bg),
      brandInk: contrast(p.brandInk, p.brand), sparkInk: contrast(p.sparkInk, p.spark), sparkOnBg: contrast(p.spark, p.bg),
    };
    const fail = (msg) => errors.push(`${n} ${p.name}: ${msg}`);
    if (p.r.ink < 7) fail(`ink on bg ${p.r.ink.toFixed(2)} < 7`);
    if (p.r.brandText < 4.5) fail(`brand as text on bg ${p.r.brandText.toFixed(2)} < 4.5`);
    if (p.r.brandInk < 4.5) fail(`brand ink on brand ${p.r.brandInk.toFixed(2)} < 4.5`);
    if (p.r.sparkInk < 4.5) fail(`spark ink on spark ${p.r.sparkInk.toFixed(2)} < 4.5`);
    if (p.r.sparkOnBg < 1.5) fail(`spark is nearly invisible on bg (${p.r.sparkOnBg.toFixed(2)})`);
    if (b.C < 0.045) fail(`brand is almost grey (chroma ${b.C.toFixed(3)})`);
    if (p.gap < 90) fail(`brand and spark hues are ${p.gap} degrees apart, need 90`);
    if (s.H > 12 && s.H < 42) fail(`spark hue ${Math.round(s.H)} reads as error red`);
    if (!(s.C > b.C || s.L > b.L)) fail('spark is neither lighter nor more saturated than brand');
    all.push(p);
  }
}
const names = new Set(all.map((p) => p.name));
if (names.size !== all.length) errors.push('duplicate palette names');

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s) in ${all.length} palettes. Nothing written.`);
  process.exit(1);
}

// ---------- palettes.md ----------
const f = (x) => x.toFixed(1);
let md = `# Ready palettes

${all.length} palettes for the three-color rule. Each one is a base (background and ink), a brand and a spark.
Use them when the project has no colors yet. If the project has a palette, keep it and ignore this file.

How to use one:

1. Pick by purpose, not by taste: read the "Good for" column and choose the row that fits what the page is for.
2. Copy the row into the token block. \`Surface\`, \`Muted\` and \`Line\` are neutrals already mixed from the background and the ink. For a hover shade, make the brand or the spark a little darker on a light theme and a little lighter on a dark theme.
3. Tell the user which palette you picked, by name, and why. Offer one alternative from another group.
4. Change a value only if the user asks or their logo needs it. Then check the new pairs with the script.

Every row was checked by \`tools/build-palettes.mjs\` in the repo:
ink on background at 7:1 or more, muted text at 5:1 or more, brand readable as text on the background (4.5:1),
brand ink on brand and spark ink on spark at 4.5:1 or more, brand and spark at least 90 degrees of hue apart,
and no spark in the red range that reads as an error. Light or dark is the theme of the base.
The spark is checked as a fill with its ink on top. It is not checked as a text color: on a light background
most sparks fail as text, so use a darker shade of the same hue for a spark-colored word and check it.

They are starting points. They were checked for contrast, not tested with real visitors.
`;
for (const g of groups) {
  md += `\n## ${g.name}\n\n${g.note}\n\n`;
  md += '| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|\n';
  for (const p of g.palettes) {
    const theme = lum(p.bg) > 0.3 ? 'light' : 'dark';
    md += `| ${p.n} | ${p.name} | ${p.for} | ${theme} | \`${p.bg}\` | \`${p.surface}\` | \`${p.line}\` | \`${p.ink}\` | \`${p.muted}\` | \`${p.brand}\` | \`${p.brandInk}\` | \`${p.spark}\` | \`${p.sparkInk}\` |\n`;
  }
}
md += `\n## Contrast of every palette\n\nInk, muted and brand are measured on the background. Brand ink on brand, spark ink on spark.\n\n| # | Name | Ink | Muted | Brand | Brand ink | Spark ink | Hue gap |\n|---|---|---|---|---|---|---|---|\n`;
for (const p of all) md += `| ${p.n} | ${p.name} | ${f(p.r.ink)} | ${f(p.r.muted)} | ${f(p.r.brandText)} | ${f(p.r.brandInk)} | ${f(p.r.sparkInk)} | ${p.gap} |\n`;
fs.writeFileSync(path.join(root, 'skills/three-color-rule/palettes.md'), md);

// ---------- demo/palettes.html ----------
const card = (p) => `<article style="--bg:${p.bg};--ink:${p.ink};--muted:${p.muted};--line:${p.line};--brand:${p.brand};--brand-ink:${p.brandInk};--spark:${p.spark};--spark-ink:${p.sparkInk}">
  <header><b>${p.name}</b><span>Menu</span></header>
  <h3>One clear thing to do</h3>
  <p>${p.for}.</p>
  <div><a class="go">Do it</a><a class="more">Learn more</a></div>
  <footer><i></i><i></i><i></i><small>${p.n} &middot; ${p.bg} ${p.brand} ${p.spark}</small></footer>
</article>`;
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>three-color-rule: ${all.length} ready palettes</title>
<style>
  body { margin: 0; padding: 28px; background: #e9e9e6; color: #1b1a17; font: 15px/1.45 system-ui, -apple-system, "Segoe UI", sans-serif; }
  h1 { font-size: 1.5rem; margin: 0 0 4px; }
  h2 { font-size: 1.05rem; margin: 30px 0 4px; }
  body > p { margin: 0 0 12px; max-width: 60em; color: #55524c; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(232px, 1fr)); gap: 14px; }
  article { background: var(--bg); color: var(--ink); border-radius: 10px; padding: 14px 16px 12px; border: 1px solid var(--line); }
  article header { display: flex; justify-content: space-between; align-items: baseline; font-size: .82rem; }
  article header b { color: var(--brand); }
  article header span { color: var(--muted); }
  article h3 { font-size: 1.12rem; line-height: 1.2; margin: 16px 0 4px; }
  article p { margin: 0 0 12px; color: var(--muted); font-size: .84rem; min-height: 3.6em; }
  article div { display: flex; gap: 12px; align-items: center; }
  .go { background: var(--spark); color: var(--spark-ink); font-weight: 650; padding: 7px 14px; border-radius: 7px; font-size: .88rem; }
  .more { color: var(--brand); font-size: .86rem; text-decoration: underline; }
  article footer { display: flex; align-items: center; gap: 5px; margin-top: 14px; padding-top: 10px; border-top: 1px solid var(--line); }
  article footer i { width: 13px; height: 13px; border-radius: 50%; border: 1px solid var(--line); }
  article footer i:nth-child(1) { background: var(--ink); }
  article footer i:nth-child(2) { background: var(--brand); }
  article footer i:nth-child(3) { background: var(--spark); }
  article footer small { margin-left: 4px; color: var(--muted); font: 10.5px ui-monospace, Consolas, monospace; }
</style>
</head>
<body>
<h1>three-color-rule: ${all.length} ready palettes</h1>
<p>Base, brand and spark. In each card the name and the link use the brand, and only the button uses the spark. Generated by tools/build-palettes.mjs.</p>
${groups.map((g) => `<h2>${g.name}</h2>\n<p>${g.note}</p>\n<div class="grid">\n${g.palettes.map(card).join('\n')}\n</div>`).join('\n')}
</body>
</html>
`;
fs.writeFileSync(path.join(root, 'demo/palettes.html'), html);
// ---------- demo/tour.html ----------
const tourData = all.map((p) => ({ name: p.name, group: p.group, for: p.for, bg: p.bg, surface: p.surface, line: p.line, ink: p.ink, muted: p.muted, brand: p.brand, brandInk: p.brandInk, spark: p.spark, sparkInk: p.sparkInk }));
const template = fs.readFileSync(path.join(root, 'tools/tour.template.html'), 'utf8');
if (!template.includes('/*PALETTES*/[]')) { console.error('tour.template.html has no /*PALETTES*/[] marker'); process.exit(1); }
fs.writeFileSync(path.join(root, 'demo/tour.html'), template.replace('/*PALETTES*/[]', () => JSON.stringify(tourData)));

console.log(`Wrote demo/tour.html (${all.length} palettes, 3s each).`);
console.log(`${all.length} palettes in ${groups.length} groups pass. Wrote skills/three-color-rule/palettes.md and demo/palettes.html`);
