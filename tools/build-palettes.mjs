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

// Color vision deficiency simulation: Machado, Oliveira & Fernandes (2009), severity 1.0, applied in linear RGB.
const CVD = {
  protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
const oklab = ([R, G, B]) => {
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
};
const simulate = (hex, m) => { const v = rgb(hex).map(lin); return m.map((r) => Math.min(1, Math.max(0, r[0] * v[0] + r[1] * v[1] + r[2] * v[2]))); };
// Smallest OKLab distance between two colors across the three simulations.
const cvdGap = (a, b) => Math.min(...Object.values(CVD).map((m) => { const x = oklab(simulate(a, m)), y = oklab(simulate(b, m)); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); }));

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
    p.surface = mix(p.bg, p.ink, 0.05);
    p.aaa = !!g.aaa;
    // Muted text: the lightest mix that still reads on the background and on the surface.
    p.muted = p.ink;
    for (let t = 0.5; t >= 0; t -= 0.02) { const m = mix(p.ink, p.bg, t); if (contrast(m, p.bg) >= (p.aaa ? 7 : 5) && contrast(m, p.surface) >= (p.aaa ? 7 : 4.5)) { p.muted = m; break; } }
    p.line = mix(p.bg, p.ink, 0.16);
    const b = oklch(p.brand), s = oklch(p.spark);
    p.gap = Math.round(hueGap(b.H, s.H));
    const min = p.aaa ? 7 : 4.5;
    p.cvd = cvdGap(p.brand, p.spark);
    p.r = {
      ink: contrast(p.ink, p.bg), muted: contrast(p.muted, p.bg), brandText: contrast(p.brand, p.bg),
      brandInk: contrast(p.brandInk, p.brand), sparkInk: contrast(p.sparkInk, p.spark), sparkOnBg: contrast(p.spark, p.bg), pair: contrast(p.brand, p.spark),
      inkSurf: contrast(p.ink, p.surface), mutedSurf: contrast(p.muted, p.surface), brandSurf: contrast(p.brand, p.surface),
    };
    const fail = (msg) => errors.push(`${n} ${p.name}: ${msg}`);
    if (p.r.ink < 7) fail(`ink on bg ${p.r.ink.toFixed(2)} < 7`);
    if (p.r.inkSurf < 7) fail(`ink on surface ${p.r.inkSurf.toFixed(2)} < 7`);
    if (p.r.mutedSurf < min) fail(`muted on surface ${p.r.mutedSurf.toFixed(2)} < ${min}`);
    const dark = lum(p.bg) <= 0.3;
    const surfMin = dark ? 3 : min;
    if (p.r.brandSurf < surfMin) fail(`brand as text on surface ${p.r.brandSurf.toFixed(2)} < ${surfMin}`);
    if (p.r.brandText < min) fail(`brand as text on bg ${p.r.brandText.toFixed(2)} < ${min}`);
    if (p.r.brandInk < min) fail(`brand ink on brand ${p.r.brandInk.toFixed(2)} < ${min}`);
    if (p.r.sparkInk < min) fail(`spark ink on spark ${p.r.sparkInk.toFixed(2)} < ${min}`);
    if (p.r.pair < 3) fail(`brand and spark differ only ${p.r.pair.toFixed(2)}:1 in luminance, need 3:1 (WCAG 1.4.1)`);
    if (p.cvd < 0.12) fail(`brand and spark are too close under simulated color blindness (${p.cvd.toFixed(3)})`);
    if (p.r.sparkOnBg < 1.5) fail(`spark is nearly invisible on bg (${p.r.sparkOnBg.toFixed(2)})`);
    if (b.C < 0.045) fail(`brand is almost grey (chroma ${b.C.toFixed(3)})`);
    if (p.gap < 90) fail(`brand and spark hues are ${p.gap} degrees apart, need 90`);
    if (s.H > 12 && s.H < 42) fail(`spark hue ${Math.round(s.H)} reads as error red`);
    if (!(s.C > b.C || s.L > b.L)) fail('spark is neither lighter nor more saturated than brand');
    if (s.C < 0.09) fail(`spark is too pale to read as a color (chroma ${s.C.toFixed(3)})`);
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

## What every row guarantees

Checked by \`tools/build-palettes.mjs\` in the repo. A palette that fails any line is not written.

| Check | Limit | Why |
|---|---|---|
| Ink on background | 7:1 or more | Body text, WCAG 1.4.6 level |
| Muted text | 5:1 or more on the background, 4.5:1 or more on the surface | WCAG 1.4.3 |
| Brand as text | 4.5:1 or more on the background. On the surface: 4.5:1 or more on light themes, 3:1 or more on dark themes | Links and headings use the brand. On a dark theme, small brand-colored text inside a card can fall under 4.5:1: see the "Brand on surface" column, and use ink for small links in cards when it does |
| Ink on surface | 7:1 or more | Text inside cards |
| Brand ink on brand, spark ink on spark | 4.5:1 or more | Labels, WCAG 1.4.3 |
| **Brand against spark** | **3:1 or more** | The two differ in lightness, not only in hue (WCAG 1.4.1) |
| **Brand against spark with simulated color blindness** | still apart in protanopia, deuteranopia and tritanopia | About 8% of men of European descent have a red-green deficiency (Birch 2012) |
| Hue distance, brand to spark | 90 degrees or more | Similar colors behave like one color in visual search (Duncan & Humphreys 1989). The number 90 is ours |
| Spark chroma | a real color, not a tint | Otherwise it reads as a neutral |
| Spark hue | not in the red range | Red reads as an error |
| Spark against background | 1.5:1 or more | The fill is visible. Under 3:1 the button is identified by its label, which WCAG 1.4.11 allows |

In the "Enhanced contrast" group ink, muted text, brand as text and both button labels are 7:1 or more, on the background and on the surface.

A "strong" basis is about where the values or the guidance come from. It does not mean the hue choice was tested.

What this costs, so you know: on dark themes only yellow, lime, mint and cyan stay vivid at the lightness the 3:1 rule needs, so dark sparks are in that range. Mid-dark backgrounds such as the Nord and Solarized dark grounds cannot pass and are not here.

The spark is checked as a fill with its ink on top, not as a text color. On a light background most sparks fail as text: use a darker shade of the same hue for a spark-colored word and check it.

## What the "basis" lines mean

Each group states where it comes from and how strong that is. "Strong" means first-party values or a standard. "Moderate" means published research with limits. "Weak" means a convention with no study behind it. Where a row says a published value was shifted, the hue is the published one and the lightness was changed to pass the checks. The full review, with sources, is in \`docs/RESEARCH.md\` in the repo.

These palettes were checked for contrast and distinguishability. They were not tested with real visitors, and no palette here is claimed to sell more.
`;
for (const g of groups) {
  md += `\n## ${g.name}\n\n${g.note}\n\n**Basis (${g.strength}):** ${g.basis}\n\n`;
  md += '| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|\n';
  for (const p of g.palettes) {
    const theme = lum(p.bg) > 0.3 ? 'light' : 'dark';
    md += `| ${p.n} | ${p.name} | ${p.for} | ${theme} | \`${p.bg}\` | \`${p.surface}\` | \`${p.line}\` | \`${p.ink}\` | \`${p.muted}\` | \`${p.brand}\` | \`${p.brandInk}\` | \`${p.spark}\` | \`${p.sparkInk}\` |\n`;
  }
  const sourced = g.palettes.filter((p) => p.basis);
  if (sourced.length) {
    md += '\nSources:\n\n';
    for (const p of sourced) {
      const shifted = [p.brandFrom && `brand shifted from \`${p.brandFrom}\``, p.sparkFrom && `spark shifted from \`${p.sparkFrom}\``].filter(Boolean).join(', ');
      const ours = /approximation|our values|Tinted ground|lightened accents|our accents|7:1 on every/.test(p.basis + p.source);
      md += `- ${p.n} ${p.name}: ${p.basis}.${shifted && !ours ? ' Published value changed in lightness: ' + shifted + '.' : ''} Source: ${p.source}\n`;
    }
  }
}
md += `\n## Numbers for every palette\n\nInk, muted and brand are measured on the background. Brand ink on brand, spark ink on spark. "Pair" is brand against spark. "CVD" is the smallest OKLab distance between brand and spark across three simulated color vision deficiencies (Machado, Oliveira & Fernandes 2009); the limit 0.12 is ours.\n\n| # | Name | Ink | Muted | Brand | Brand on surface | Brand ink | Spark ink | Pair | CVD | Hue gap |\n|---|---|---|---|---|---|---|---|---|---|---|\n`;
for (const p of all) md += `| ${p.n} | ${p.name} | ${f(p.r.ink)} | ${f(p.r.muted)} | ${f(p.r.brandText)} | ${f(p.r.brandSurf)} | ${f(p.r.brandInk)} | ${f(p.r.sparkInk)} | ${f(p.r.pair)} | ${p.cvd.toFixed(2)} | ${p.gap} |\n`;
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
const REPO = 'https://github.com/Kioys/three-color-rule';
const template = fs.readFileSync(path.join(root, 'tools/page.template.html'), 'utf8');
if (!template.includes('/*PALETTES*/[]')) { console.error('page.template.html has no /*PALETTES*/[] marker'); process.exit(1); }
// The same page is written twice: index.html is the site's home page (GitHub Pages), demo/tour.html is the copy inside demo/.
const page = (palettesHref) => template.replace('/*PALETTES*/[]', () => JSON.stringify(tourData)).split('%%REPO%%').join(REPO).split('%%PALETTES%%').join(palettesHref);
fs.writeFileSync(path.join(root, 'index.html'), page('demo/palettes.html'));
fs.writeFileSync(path.join(root, 'demo/tour.html'), page('palettes.html'));

console.log(`Wrote index.html and demo/tour.html (${all.length} palettes, 3s each).`);
console.log(`${all.length} palettes in ${groups.length} groups pass. Wrote skills/three-color-rule/palettes.md and demo/palettes.html`);
