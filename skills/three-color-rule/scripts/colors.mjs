#!/usr/bin/env node
// colors.mjs - list the colors a frontend really uses, and compute WCAG contrast.
// Part of the three-color-rule skill. No dependencies. Needs Node 18 or newer.
//
//   node colors.mjs <file-or-folder>...            full report
//   node colors.mjs <path>... --uses <name>...     every CSS rule that uses a token or a color,
//                                                  e.g. --uses --spark --spark-text  or  --uses "#e7a52e"
//   node colors.mjs <path>... --all                do not shorten location lists
//   node colors.mjs <path>... --json               machine-readable output
//   node colors.mjs --contrast <text> <background> [<text> <background>...]
//   node colors.mjs --info <color>...              lightness, chroma and hue of colors, before any file exists
//
// It reads CSS (also inside <style> blocks and style="" attributes), resolves
// var(--tokens) defined in the scanned files, and reports what it could not resolve.
// It only reports. It never edits files.

import fs from 'node:fs';
import path from 'node:path';

const STYLE_EXT = new Set(['.css', '.scss', '.sass', '.less', '.pcss']);
const MARKUP_EXT = new Set(['.html', '.htm', '.vue', '.svelte', '.astro', '.php']);
const CODE_EXT = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.mdx']);
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.nuxt', '.svelte-kit', 'out', 'coverage', 'vendor', '.cache']);

const NAMED = {
  white: '#ffffff', black: '#000000', red: '#ff0000', green: '#008000', blue: '#0000ff',
  yellow: '#ffff00', orange: '#ffa500', purple: '#800080', pink: '#ffc0cb', gray: '#808080',
  grey: '#808080', silver: '#c0c0c0', navy: '#000080', teal: '#008080', aqua: '#00ffff',
  cyan: '#00ffff', lime: '#00ff00', maroon: '#800000', olive: '#808000', fuchsia: '#ff00ff',
  magenta: '#ff00ff', gold: '#ffd700', tomato: '#ff6347', crimson: '#dc143c', coral: '#ff7f50',
  salmon: '#fa8072', indigo: '#4b0082', violet: '#ee82ee', brown: '#a52a2a', beige: '#f5f5dc',
  ivory: '#fffff0', whitesmoke: '#f5f5f5', lightgray: '#d3d3d3', lightgrey: '#d3d3d3',
  darkgray: '#a9a9a9', darkgrey: '#a9a9a9', dimgray: '#696969', dimgrey: '#696969',
  royalblue: '#4169e1', dodgerblue: '#1e90ff', steelblue: '#4682b4', skyblue: '#87ceeb',
  slategray: '#708090', slategrey: '#708090', darkblue: '#00008b', darkgreen: '#006400',
  darkred: '#8b0000', orangered: '#ff4500', hotpink: '#ff69b4', rebeccapurple: '#663399',
  seagreen: '#2e8b57', forestgreen: '#228b22', limegreen: '#32cd32', firebrick: '#b22222',
  goldenrod: '#daa520', khaki: '#f0e68c', lavender: '#e6e6fa', turquoise: '#40e0d0',
};

const COLOR_PROP = /^(color|background|background-color|background-image|border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-color)?|outline(-color)?|box-shadow|text-shadow|fill|stroke|accent-color|caret-color|text-decoration(-color)?|column-rule(-color)?|stop-color|flood-color|scrollbar-color|-webkit-text-fill-color|-webkit-text-stroke(-color)?)$/;

const TW_NEUTRAL = new Set(['slate', 'gray', 'zinc', 'neutral', 'stone']);
const TW_RE = /(?<![\w-])((?:[a-z-]+:)*)(bg|text|border|ring|fill|stroke|from|via|to|outline|decoration|divide|shadow|accent|caret|placeholder)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(50|[1-9]00|950)(?:\/\d+)?(?![\w-])/g;

// ---------- color math ----------

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return { r: r + m, g: g + m, b: b + m };
}

function oklabToRgb(L, a, b) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return {
    r: clamp01(toGamma(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s)),
    g: clamp01(toGamma(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s)),
    b: clamp01(toGamma(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)),
  };
}

function rgbToOklch({ r, g, b }) {
  const R = toLinear(r), G = toLinear(g), B = toLinear(b);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(a, bb);
  let H = (Math.atan2(bb, a) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { L, C, H };
}

function luminance({ r, g, b }) {
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrast(c1, c2) {
  const a = luminance(c1), b = luminance(c2);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function toHex(c) {
  const h = (x) => Math.round(clamp01(x) * 255).toString(16).padStart(2, '0');
  const base = '#' + h(c.r) + h(c.g) + h(c.b);
  return c.a < 1 ? `${base} @${Math.round(c.a * 100)}%` : base;
}

function num(tok, pctScale) {
  if (tok == null) return NaN;
  if (tok.endsWith('%')) return (parseFloat(tok) / 100) * pctScale;
  return parseFloat(tok);
}

function parseHex(h) {
  if (![3, 4, 6, 8].includes(h.length)) return null;
  if (h.length <= 4) h = [...h].map((x) => x + x).join('');
  const v = (i) => parseInt(h.slice(i, i + 2), 16) / 255;
  return { r: v(0), g: v(2), b: v(4), a: h.length === 8 ? v(6) : 1 };
}

function parseFn(name, args) {
  if (/var\(|calc\(|\bfrom\b|\bnone\b/.test(args)) return null;
  const p = args.trim().split(/[\s,/]+/).filter(Boolean);
  if (p.length < 3) return null;
  const alpha = p[3] == null ? 1 : clamp01(num(p[3], 1));
  let rgb;
  name = name.toLowerCase();
  if (name.startsWith('rgb')) rgb = { r: clamp01(num(p[0], 255) / 255), g: clamp01(num(p[1], 255) / 255), b: clamp01(num(p[2], 255) / 255) };
  else if (name.startsWith('hsl')) rgb = hslToRgb(parseFloat(p[0]), clamp01(num(p[1], 1)), clamp01(num(p[2], 1)));
  else if (name === 'oklch') {
    const L = num(p[0], 1), C = num(p[1], 0.4), H = (parseFloat(p[2]) * Math.PI) / 180;
    rgb = oklabToRgb(L, C * Math.cos(H), C * Math.sin(H));
  } else if (name === 'oklab') rgb = oklabToRgb(num(p[0], 1), num(p[1], 0.4), num(p[2], 0.4));
  if (!rgb || [rgb.r, rgb.g, rgb.b, alpha].some(Number.isNaN)) return null;
  return { ...rgb, a: alpha };
}

function parseOne(str) {
  const s = str.trim();
  const found = findColors(s, true).colors;
  return found.length === 1 ? found[0].c : null;
}

// Finds every color written in a CSS value. Returns parsed colors and what it could not read.
function findColors(value, allowNamed) {
  const colors = [];
  const unsupported = [];
  const re = /(?<![\w&])#([0-9a-fA-F]{3,8})(?![\w-])|(?<![\w-])(rgba?|hsla?|oklch|oklab)\(([^()]*)\)|(?<![\w-])(color-mix|lab|lch|color|hwb|light-dark)\(/gi;
  let m;
  while ((m = re.exec(value))) {
    if (m[1]) {
      const c = parseHex(m[1]);
      if (c) colors.push({ raw: m[0], c, index: m.index });
    } else if (m[2]) {
      const c = parseFn(m[2], m[3]);
      if (c) colors.push({ raw: m[0], c, index: m.index });
      else unsupported.push(m[0]);
    } else unsupported.push(m[4] + '()');
  }
  if (allowNamed) {
    const nre = /(?<![\w#.-])([a-zA-Z]+)(?![\w(-])/g;
    while ((m = nre.exec(value))) {
      const hex = NAMED[m[1].toLowerCase()];
      if (hex) colors.push({ raw: m[1], c: parseHex(hex.slice(1)), index: m.index });
    }
    colors.sort((a, b) => a.index - b.index);
  }
  return { colors, unsupported };
}

// ---------- reading files ----------

function collectFiles(inputs) {
  const files = [];
  const walk = (p) => {
    let st;
    try { st = fs.statSync(p); } catch { console.log(`Path not found: ${p}`); return; }
    if (st.isDirectory()) {
      for (const name of fs.readdirSync(p)) {
        if (SKIP_DIRS.has(name) || name.startsWith('.')) continue;
        walk(path.join(p, name));
      }
    } else {
      const ext = path.extname(p).toLowerCase();
      if ((STYLE_EXT.has(ext) || MARKUP_EXT.has(ext) || CODE_EXT.has(ext)) && !/\.min\.(css|js)$/.test(p) && st.size < 2_000_000) files.push(p);
    }
  };
  inputs.forEach(walk);
  return files;
}

const lineAt = (text, index) => {
  let n = 1;
  for (let i = 0; i < index; i++) if (text.charCodeAt(i) === 10) n++;
  return n;
};
const blank = (s) => s.replace(/[^\n]/g, ' ');

// Walks CSS text and returns its declarations with selector, at-rules and line number.
function parseCss(css, lineOffset, file, out, ruleCounter) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, blank);
  const stack = [];
  let buf = '', bufLine = 0, line = 1, paren = 0, quote = null;
  const flush = () => {
    const text = buf.trim();
    buf = '';
    if (!text || !stack.length) return;
    const i = text.indexOf(':');
    if (i < 1) return;
    const prop = text.slice(0, i).trim().toLowerCase();
    if (!/^(--[\w-]+|[a-z-]+)$/.test(prop)) return;
    const frames = stack.filter((f) => !f.prelude.startsWith('@') || /^@(page|font-face)/.test(f.prelude));
    out.push({
      file, line: bufLine + lineOffset, prop,
      value: text.slice(i + 1).replace(/!important/i, '').replace(/\s+/g, ' ').trim(),
      selector: frames.map((f) => f.prelude).join(' ') || '(no selector)',
      at: stack.filter((f) => f.prelude.startsWith('@')).map((f) => f.prelude),
      ruleId: stack[stack.length - 1].id,
    });
  };
  for (let i = 0; i < css.length; i++) {
    const ch = css[i];
    if (ch === '\n') line++;
    if (quote) { buf += ch; if (ch === quote && css[i - 1] !== '\\') quote = null; continue; }
    if (ch === '"' || ch === "'") { quote = ch; buf += ch; continue; }
    if (ch === '(') paren++;
    if (ch === ')') paren = Math.max(0, paren - 1);
    if (paren === 0 && ch === '{') {
      stack.push({ prelude: buf.trim().replace(/\s+/g, ' '), id: ++ruleCounter.n });
      buf = '';
    } else if (paren === 0 && ch === '}') {
      flush();
      stack.pop();
    } else if (paren === 0 && ch === ';') {
      flush();
    } else {
      if (!buf.trim() && ch.trim()) bufLine = line;
      buf += ch;
    }
  }
}

function readFile(file, state) {
  let text = fs.readFileSync(file, 'utf8');
  const ext = path.extname(file).toLowerCase();
  let rel = path.relative(process.cwd(), file).replace(/\\/g, '/') || file;
  if (rel.startsWith('..') || path.isAbsolute(rel)) rel = file.replace(/\\/g, '/').split('/').slice(-2).join('/');

  if (STYLE_EXT.has(ext)) {
    parseCss(text, 0, rel, state.decls, state.rules);
    return;
  }
  if (MARKUP_EXT.has(ext)) {
    text = text.replace(/<!--[\s\S]*?-->/g, blank);
    text = text.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (all, open, css, close, index) => {
      parseCss(css, lineAt(text, index + open.length) - 1, rel, state.decls, state.rules);
      return blank(all);
    });
    text = text.replace(/\sstyle\s*=\s*("([^"]*)"|'([^']*)')/gi, (all, q, a, b, index) => {
      const css = a ?? b;
      parseCss(`[inline style] {${css}}`, lineAt(text, index) - 1, rel, state.decls, state.rules);
      return blank(all);
    });
  }
  // Colors written outside CSS: SVG attributes, JS objects, Tailwind arbitrary values.
  const lines = text.split('\n');
  lines.forEach((ln, idx) => {
    state.lines.push({ file: rel, line: idx + 1, text: ln });
    const cleaned = ln.replace(/href\s*=\s*["']#[^"']*["']/gi, '').replace(/url\(\s*#[^)]*\)/gi, '');
    for (const f of findColors(cleaned, false).colors) {
      state.loose.push({ file: rel, line: idx + 1, c: f.c, raw: f.raw });
    }
    let m;
    if (MARKUP_EXT.has(ext)) {
      const vre = /var\(\s*(--[\w-]+)/g;
      while ((m = vre.exec(ln))) state.markupVars.push({ file: rel, line: idx + 1, name: m[1] });
    }
    TW_RE.lastIndex = 0;
    while ((m = TW_RE.exec(ln))) {
      state.tailwind.push({ file: rel, line: idx + 1, cls: m[0], family: m[3], shade: m[4] });
    }
  });
}

// ---------- tokens and themes ----------

const ROOT_SEL = /^((:root|html|body|\*|:host)\s*,?\s*)+$/;

function scopeOf(decl) {
  if (decl.selector === '(no selector)' && decl.at.some((a) => /^@theme\b/.test(a))) return 'default'; // Tailwind v4 @theme
  const scheme = decl.at.find((a) => /prefers-color-scheme/.test(a));
  const root = ROOT_SEL.test(decl.selector);
  if (scheme && root) return scheme.replace(/\s+/g, ' ');
  if (!scheme && root) return 'default';
  if (/dark|light|theme/i.test(decl.selector)) return decl.selector;
  return 'local:' + decl.selector;
}

function splitVar(value, start) {
  // value[start] is the "(" after "var". Returns the name, the fallback and the end index.
  let depth = 0, comma = -1;
  for (let i = start; i < value.length; i++) {
    if (value[i] === '(') depth++;
    else if (value[i] === ')') { depth--; if (depth === 0) {
      const inner = value.slice(start + 1, i);
      const c = comma < 0 ? -1 : comma - start - 1;
      return { name: (c < 0 ? inner : inner.slice(0, c)).trim(), fallback: c < 0 ? null : inner.slice(c + 1).trim(), end: i };
    } } else if (value[i] === ',' && depth === 1 && comma < 0) comma = i;
  }
  return null;
}

function makeResolver(tokens) {
  const lookup = (name, theme, selector) => {
    const defs = tokens.get(name);
    if (!defs) return undefined;
    const pick = (scope) => { const d = defs.filter((x) => x.scope === scope); return d.length ? d[d.length - 1] : undefined; };
    return pick('local:' + selector) || pick(theme) || pick('default') || (defs.length === 1 ? defs[0] : undefined);
  };
  const resolve = (value, theme, selector, missing, used, depth = 0) => {
    let out = value, from = 0;
    for (;;) {
      const i = out.indexOf('var(', from);
      if (i < 0) break;
      const v = splitVar(out, i + 3);
      if (!v) break;
      if (depth === 0 && used) used.add(v.name);
      const def = depth < 12 ? lookup(v.name, theme, selector) : undefined;
      let rep;
      if (def) rep = resolve(def.value, theme, selector, missing, null, depth + 1);
      else if (v.fallback != null) rep = resolve(v.fallback, theme, selector, missing, null, depth + 1);
      else { rep = ' UNRESOLVED '; if (missing) missing.add(v.name); }
      out = out.slice(0, i) + rep + out.slice(v.end + 1);
      from = i + rep.length;
    }
    return out;
  };
  return { lookup, resolve };
}

// ---------- classification ----------

function hueName(h) {
  if (h < 20 || h >= 345) return 'pink-red';
  if (h < 45) return 'red';
  if (h < 70) return 'orange';
  if (h < 110) return 'yellow-amber';
  if (h < 160) return 'green';
  if (h < 205) return 'teal';
  if (h < 275) return 'blue';
  if (h < 325) return 'purple';
  return 'pink';
}

function isNeutral(lch) {
  if (lch.C < 0.04) return true;
  return (lch.L > 0.93 || lch.L < 0.2) && lch.C < 0.055;
}

function groupColors(entries) {
  // entries: [{hex, c, lch, uses: []}]
  const neutrals = entries.filter((e) => isNeutral(e.lch));
  const chroma = entries.filter((e) => !isNeutral(e.lch)).sort((a, b) => a.lch.H - b.lch.H);
  const families = [];
  for (const e of chroma) {
    const last = families[families.length - 1];
    if (last && e.lch.H - last[last.length - 1].lch.H <= 28) last.push(e);
    else families.push([e]);
  }
  if (families.length > 1) {
    const first = families[0], last = families[families.length - 1];
    if (first[0].lch.H + 360 - last[last.length - 1].lch.H <= 28) families[0] = families.pop().concat(first);
  }
  return {
    neutrals: neutrals.sort((a, b) => b.lch.L - a.lch.L),
    families: families.map((f) => {
      const uses = f.reduce((n, e) => n + e.uses.length, 0);
      const main = [...f].sort((a, b) => b.uses.length - a.uses.length || b.lch.C - a.lch.C)[0];
      return { name: hueName(main.lch.H), hue: Math.round(main.lch.H), uses, colors: f.sort((a, b) => b.uses.length - a.uses.length) };
    }).sort((a, b) => b.uses - a.uses),
  };
}

// ---------- analysis ----------

function analyze(files) {
  const state = { decls: [], loose: [], tailwind: [], markupVars: [], lines: [], rules: { n: 0 } };
  for (const f of files) readFile(f, state);

  const tokens = new Map();
  for (const d of state.decls) {
    if (!d.prop.startsWith('--')) continue;
    if (!tokens.has(d.prop)) tokens.set(d.prop, []);
    tokens.get(d.prop).push({ value: d.value, file: d.file, line: d.line, scope: scopeOf(d) });
  }
  const { lookup, resolve } = makeResolver(tokens);

  const themes = ['default'];
  for (const defs of tokens.values()) for (const d of defs) if (d.scope !== 'default' && !d.scope.startsWith('local:') && !themes.includes(d.scope)) themes.push(d.scope);

  const unresolved = [];
  const tokenUses = new Map();
  const perTheme = {};

  for (const theme of themes) {
    const byHex = new Map();
    const add = (c, use) => {
      const hex = toHex(c);
      if (!byHex.has(hex)) byHex.set(hex, { hex, c, lch: rgbToOklch(c), uses: [] });
      byHex.get(hex).uses.push(use);
    };
    const rules = new Map();
    for (const d of state.decls) {
      if (d.prop.startsWith('--')) continue;
      const own = d.at.find((a) => /prefers-color-scheme/.test(a));
      if (own && own.replace(/\s+/g, ' ') !== theme) continue;
      const missing = new Set(), used = new Set();
      const value = resolve(d.value, theme, d.selector, missing, used);
      if (theme === 'default' || own) {
        for (const name of used) {
          if (!tokenUses.has(name)) tokenUses.set(name, []);
          tokenUses.get(name).push({ file: d.file, line: d.line, selector: d.selector, prop: d.prop });
        }
        if (COLOR_PROP.test(d.prop)) for (const name of missing) unresolved.push({ file: d.file, line: d.line, what: `var(${name}) is not defined in the scanned files`, selector: d.selector });
      }
      const found = findColors(value, COLOR_PROP.test(d.prop));
      if (theme === 'default') for (const u of found.unsupported) unresolved.push({ file: d.file, line: d.line, what: `${u} is not computed by this script`, selector: d.selector });
      const via = [...used].join(', ');
      for (const f of found.colors) add(f.c, { file: d.file, line: d.line, selector: d.selector, prop: d.prop, via });
      if (!rules.has(d.ruleId)) rules.set(d.ruleId, { selector: d.selector, file: d.file, line: d.line });
      const r = rules.get(d.ruleId);
      const single = found.colors.length === 1 && !found.unsupported.length && !missing.size ? found.colors[0].c : null;
      if (d.prop === 'color') { r.fg = single; r.fgLine = d.line; r.fgSeen = true; }
      if (d.prop === 'background-color' || (d.prop === 'background' && !/gradient|url\(/.test(value))) { r.bg = single; r.bgSeen = true; }
    }
    if (theme === 'default') {
      for (const l of state.loose) add(l.c, { file: l.file, line: l.line, selector: '(outside CSS)', prop: l.raw, via: '' });
      for (const name of tokens.keys()) {
        if (!name.startsWith('--color-')) continue;
        const def = lookup(name, 'default', ':root');
        const c = def ? parseOne(resolve(def.value, 'default', ':root', null, null)) : null;
        const short = name.slice(8).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp('(?<![\\w-])(?:[a-z0-9-]+:)*(?:bg|text|border|ring|fill|stroke|from|via|to|outline|decoration|divide|shadow|accent|caret|placeholder)-' + short + '(?:/\\d+)?(?![\\w-])', 'g');
        for (const l of state.lines) {
          let m;
          while ((m = re.exec(l.text))) {
            const use = { file: l.file, line: l.line, selector: '(Tailwind class)', prop: m[0] };
            if (!tokenUses.has(name)) tokenUses.set(name, []);
            tokenUses.get(name).push(use);
            if (c) add(c, { ...use, via: name });
          }
        }
      }
      for (const v of state.markupVars) {
        const use = { file: v.file, line: v.line, selector: '(markup attribute)', prop: 'var(' + v.name + ')' };
        if (!tokenUses.has(v.name)) tokenUses.set(v.name, []);
        tokenUses.get(v.name).push(use);
        const def = lookup(v.name, 'default', ':root');
        const c = def ? parseOne(resolve(def.value, 'default', ':root', null, null)) : null;
        if (c) add(c, { ...use, via: v.name });
      }
    }

    // Contrast pairs.
    let pageBg = null;
    const bgBySelector = new Map();
    for (const r of rules.values()) {
      if (!r.bg || r.bg.a < 1) continue;
      for (const part of r.selector.split(',').map((x) => x.trim())) {
        if (/^(html|body|:root)$/.test(part)) pageBg = r.bg;
        bgBySelector.set(part, r.bg);
      }
    }
    // ".band h2" sets no background: look for a rule for ".band" that does.
    const parentBg = (selector) => {
      for (const part of selector.split(',').map((x) => x.trim())) {
        const bits = part.split(/\s*[>+~]\s*|\s+/).filter(Boolean);
        for (let n = bits.length - 1; n >= 1; n--) {
          for (const sep of [' ', ' > ']) {
            const hit = bgBySelector.get(bits.slice(0, n).join(sep));
            if (hit) return hit;
          }
        }
      }
      return null;
    };
    const pairs = new Map();
    for (const r of rules.values()) {
      if (!r.fgSeen) continue;
      let bg = null, kind = '';
      const up = r.bgSeen ? null : parentBg(r.selector);
      if (r.bgSeen) { bg = r.bg; kind = 'same rule'; }
      else if (up) { bg = up; kind = 'parent rule'; }
      else if (pageBg) { bg = pageBg; kind = 'page background, assumed'; }
      if (!r.fg || !bg) continue;
      if (r.fg.a < 1 || bg.a < 1) continue;
      const key = toHex(r.fg) + toHex(bg) + kind;
      if (!pairs.has(key)) pairs.set(key, { fg: toHex(r.fg), bg: toHex(bg), ratio: contrast(r.fg, bg), kind, where: [] });
      pairs.get(key).where.push({ file: r.file, line: r.fgLine, selector: r.selector });
    }
    perTheme[theme] = {
      groups: groupColors([...byHex.values()]),
      pairs: [...pairs.values()].sort((a, b) => a.ratio - b.ratio),
      pageBg: pageBg ? toHex(pageBg) : null,
    };
  }

  const tokenList = [];
  for (const [name, defs] of tokens) {
    for (const d of defs) {
      const theme = d.scope.startsWith('local:') ? 'default' : d.scope;
      const sel = d.scope.startsWith('local:') ? d.scope.slice(6) : ':root';
      const missing = new Set();
      const value = resolve(d.value, theme, sel, missing, null);
      let c = parseOne(value);
      let note = '';
      if (!c && /^[\d.]+(deg)?[\s,]+[\d.]+%[\s,]+[\d.]+%$/.test(value)) { c = parseOne(`hsl(${value})`); note = 'bare HSL triplet'; }
      if (!c) continue; // not a single color (fonts, shadows, sizes...)
      const lch = rgbToOklch(c);
      tokenList.push({ name, hex: toHex(c), scope: d.scope, file: d.file, line: d.line, kind: isNeutral(lch) ? 'neutral' : hueName(lch.H), uses: (tokenUses.get(name) || []).length, note });
    }
  }

  const tw = new Map();
  for (const t of state.tailwind) {
    const key = `${t.family}-${t.shade}`;
    if (!tw.has(key)) tw.set(key, { color: key, family: t.family, neutral: TW_NEUTRAL.has(t.family), uses: [] });
    tw.get(key).uses.push({ file: t.file, line: t.line, cls: t.cls });
  }

  return { files: files.length, themes, tokens: tokenList, tokenUses, perTheme, unresolved, tailwind: [...tw.values()].sort((a, b) => b.uses.length - a.uses.length), lookup };
}

// ---------- output ----------

function grade(r) {
  if (r >= 4.5) return 'AA pass';
  if (r >= 3) return 'AA only for large text or UI parts';
  return 'AA FAIL';
}

function places(uses, all, max = 8) {
  const seen = new Set();
  const list = [];
  let lastFile = null;
  for (const u of uses) {
    const k = `${u.file}:${u.line}`;
    if (seen.has(k)) continue;
    seen.add(k);
    list.push(u.file === lastFile ? `:${u.line}` : k);
    lastFile = u.file;
  }
  if (all || list.length <= max) return list.join(', ');
  return list.slice(0, max).join(', ') + `, +${list.length - max} more (use --all)`;
}

function selectorList(where, all) {
  const list = [...new Set(where.map((x) => x.selector))];
  return all || list.length <= 4 ? list.join(' | ') : list.slice(0, 4).join(' | ') + ' | +' + (list.length - 4) + ' more selectors (use --all)';
}

function printReport(res, opts) {
  const o = [];
  o.push(`three-color-rule color report: ${res.files} file(s) scanned`);
  o.push('');
  if (res.tokens.length) {
    o.push('COLOR TOKENS (custom properties that hold one color)');
    const w = Math.max(...res.tokens.map((t) => t.name.length));
    for (const t of res.tokens) {
      const theme = t.scope === 'default' ? '' : `  [${t.scope.replace(/^local:/, 'only in ')}]`;
      o.push(`  ${t.name.padEnd(w)}  ${t.hex.padEnd(12)} ${t.kind.padEnd(12)} used ${String(t.uses).padStart(2)}x  ${t.file}:${t.line}${theme}${t.note ? '  (' + t.note + ')' : ''}`);
    }
    const unused = res.tokens.filter((t) => t.uses === 0 && t.scope === 'default').map((t) => t.name);
    if (unused.length) o.push(`  Defined but never used: ${unused.join(', ')}`);
    o.push('');
  }
  for (const theme of res.themes) {
    const t = res.perTheme[theme];
    const total = t.groups.neutrals.length + t.groups.families.reduce((n, f) => n + f.colors.length, 0);
    if (!total) continue;
    o.push(`COLORS IN USE - theme: ${theme}  (${total} distinct, tokens resolved)`);
    const row = (e) => `    ${e.hex.padEnd(12)} L${e.lch.L.toFixed(2)} C${e.lch.C.toFixed(2)} H${String(Math.round(e.lch.H)).padStart(3)}  ${String(e.uses.length).padStart(2)}x  ${[...new Set(e.uses.map((u) => u.via).filter(Boolean))].join(', ') || 'written directly'}  ->  ${places(e.uses, opts.all)}`;
    o.push(`  Neutrals (${t.groups.neutrals.length})`);
    t.groups.neutrals.forEach((e) => o.push(row(e)));
    t.groups.families.forEach((f, i) => {
      o.push(`  Hue family ${i + 1}: ${f.name}, about ${f.hue} degrees (${f.colors.length} shade(s), ${f.uses} use(s))`);
      f.colors.forEach((e) => o.push(row(e)));
    });
    o.push(`  => ${t.groups.families.length} hue famil${t.groups.families.length === 1 ? 'y' : 'ies'} besides neutrals. This is a count, not a verdict: decide which family is brand,`);
    o.push('     which is spark, and whether the others are status or content. L, C, H are OKLCH lightness, chroma and hue.');
    o.push('     Colors within 28 degrees of hue are grouped, so a red status color can land in the same family as an amber.');
    o.push('     Very dark or very pale shades of a role color can be listed under Neutrals: compare their H with the families.');
    o.push('');
    if (t.pairs.length) {
      const line = (p) => `  ${p.ratio.toFixed(2).padStart(5)}:1  ${grade(p.ratio).padEnd(34)} ${p.fg} on ${p.bg}  ${places(p.where, opts.all, 4)}  ${selectorList(p.where, opts.all)}`;
      const sure = t.pairs.filter((p) => p.kind === 'same rule');
      const parent = t.pairs.filter((p) => p.kind === 'parent rule');
      const guess = t.pairs.filter((p) => p.kind === 'page background, assumed');
      if (sure.length) {
        o.push(`CONTRAST, RELIABLE - theme: ${theme}  (text color and background set in the same rule)`);
        sure.forEach((p) => o.push(line(p)));
        o.push('');
      }
      if (parent.length) {
        o.push(`CONTRAST, LIKELY - theme: ${theme}  (the rule sets no background; it was taken from the rule for its parent selector)`);
        parent.forEach((p) => o.push(line(p)));
        o.push('');
      }
      if (guess.length) {
        o.push(`CONTRAST, ASSUMED - theme: ${theme}  (the rule sets no background, so the page background ${t.pageBg} was used)`);
        guess.forEach((p) => o.push(line(p)));
        o.push('  Verify every line, passing or failing: find the element in the markup. If it sits on a card,');
        o.push('  a band or a dark block the real pair is different. Recompute real pairs with --contrast.');
        o.push('  Text that inherits its color (no "color" in its own rule) is not listed anywhere: add those pairs yourself.');
        o.push('');
      }
    }
  }
  if (res.tailwind.length) {
    o.push('TAILWIND COLOR CLASSES (values live in the Tailwind theme: not resolved, no contrast computed)');
    for (const t of res.tailwind) o.push(`  ${t.color.padEnd(14)} ${String(t.uses.length).padStart(3)}x  ${t.neutral ? 'neutral ' : 'chromatic'}  ${places(t.uses, opts.all, 6)}`);
    const fam = new Set(res.tailwind.filter((t) => !t.neutral).map((t) => t.family));
    o.push(`  => ${fam.size} chromatic Tailwind famil${fam.size === 1 ? 'y' : 'ies'}: ${[...fam].join(', ') || 'none'}`);
    o.push('');
  }
  if (res.unresolved.length) {
    o.push('NOT RESOLVED (do not guess these values)');
    const seen = new Set();
    for (const u of res.unresolved) {
      const k = `${u.file}:${u.line} ${u.what}`;
      if (seen.has(k)) continue;
      seen.add(k);
      o.push(`  ${u.file}:${u.line}  ${u.what}  (${u.selector})`);
    }
    o.push('');
  }
  o.push('Limits: static reading only. It does not know which element sits on which background,');
  o.push('what is visible on one screen, or colors set by JavaScript, images or a remote theme.');
  o.push('It ignores filter, opacity and blend modes, browser default colors (unstyled links, focus rings),');
  o.push('and URL-encoded colors inside data: URLs.');
  console.log(o.join('\n'));
}

function printUses(res, target) {
  const name = target.startsWith('--') ? target : null;
  if (name) {
    if (!res.tokens.some((t) => t.name === name) && !res.tokenUses.has(name)) { console.log(`${name}: no token with this name in the scanned files.`); return; }
    const uses = res.tokenUses.get(name) || [];
    console.log(`${name}: used in ${uses.length} place(s). CSS rules are listed, not elements: one rule can style many elements.`);
    for (const u of uses) console.log(`  ${u.file}:${u.line}  ${u.selector}  { ${u.prop} }`);
    return;
  }
  const c = parseOne(target);
  if (!c) { console.error(`Not a token or a color: ${target}`); process.exit(2); }
  const hex = toHex(c);
  for (const theme of res.themes) {
    const g = res.perTheme[theme].groups;
    const e = [...g.neutrals, ...g.families.flatMap((f) => f.colors)].find((x) => x.hex === hex);
    if (!e) continue;
    console.log(`${hex} - theme: ${theme}: ${e.uses.length} use(s)`);
    for (const u of e.uses) console.log(`  ${u.file}:${u.line}  ${u.selector}  { ${u.prop} }${u.via ? '  via ' + u.via : ''}`);
  }
}

// ---------- main ----------

const args = process.argv.slice(2);
if (!args.length || args.includes('--help') || args.includes('-h')) {
  console.log('Usage:\n  node colors.mjs <file-or-folder>... [--all] [--json]\n  node colors.mjs <file-or-folder>... --uses <token-or-color>...   e.g. --uses --spark --spark-text\n  node colors.mjs --contrast <text> <background> [<text> <background>...]\n  node colors.mjs --info <color>...');
  process.exit(args.length ? 0 : 2);
}
const ci = args.indexOf('--contrast');
if (ci >= 0) {
  const list = args.slice(ci + 1);
  if (!list.length || list.length % 2) { console.error('Give colors in pairs (text, background), for example: --contrast "#2a1c00" "#e7a52e"'); process.exit(2); }
  for (let i = 0; i < list.length; i += 2) {
    const a = parseOne(list[i]), b = parseOne(list[i + 1]);
    if (!a || !b) { console.error('Not a color this script can read: ' + (!a ? list[i] : list[i + 1])); process.exit(2); }
    if (a.a < 1 || b.a < 1) { console.error('One color is transparent. Contrast needs solid colors.'); process.exit(2); }
    const r = contrast(a, b);
    console.log(`${toHex(a)} on ${toHex(b)}: ${r.toFixed(2)}:1  ${grade(r)}`);
  }
  process.exit(0);
}
const ii = args.indexOf('--info');
if (ii >= 0) {
  const list = args.slice(ii + 1);
  if (!list.length) { console.error('Give one or more colors, for example: --info "#1f5f4a" "#e7a52e"'); process.exit(2); }
  const hues = [];
  for (const raw of list) {
    const c = parseOne(raw);
    if (!c) { console.error('Not a color this script can read: ' + raw); process.exit(2); }
    const k = rgbToOklch(c);
    hues.push(k.H);
    console.log(`${toHex(c).padEnd(12)} L${k.L.toFixed(2)} C${k.C.toFixed(2)} H${String(Math.round(k.H)).padStart(3)}  ${isNeutral(k) ? "neutral" : hueName(k.H)}`);
  }
  if (hues.length === 2) {
    const d = Math.abs(hues[0] - hues[1]);
    console.log(`Hue distance: ${Math.round(Math.min(d, 360 - d))} degrees (OKLCH)`);
  }
  process.exit(0);
}
const opts = { all: args.includes('--all'), json: args.includes('--json') };
const ui = args.indexOf('--uses');
const FLAGS = ['--all', '--json', '--uses'];
const usesTargets = [];
if (ui >= 0) for (let i = ui + 1; i < args.length && !FLAGS.includes(args[i]); i++) usesTargets.push(args[i]);
if (ui >= 0 && !usesTargets.length) { console.error('--uses needs a token name (--spark) or a color (#e7a52e) after it'); process.exit(2); }
const inputs = args.filter((a, i) => !FLAGS.includes(a) && !(ui >= 0 && i > ui && i <= ui + usesTargets.length));
const files = collectFiles(inputs);
if (!files.length) { console.log('No CSS, HTML or component files found in the given paths.\nNothing to scan. If this is a new page or project, there is no palette yet: that is case 1 in the skill (choose the colors).'); process.exit(0); }
const res = analyze(files);
if (usesTargets.length) usesTargets.forEach((t) => printUses(res, t));
else if (opts.json) {
  console.log(JSON.stringify({ files: res.files, themes: res.themes, tokens: res.tokens, tokenUses: Object.fromEntries(res.tokenUses), themesReport: res.perTheme, tailwind: res.tailwind, unresolved: res.unresolved }, null, 2));
} else printReport(res, opts);
