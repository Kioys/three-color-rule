# Competitor research: free agent skills in the "color roles / accent / palette / contrast" space

Date of research: 2026-11-28. Method: source files read from raw.githubusercontent.com and the GitHub API (file trees, repo metadata). No marketplace blurbs were used for any claim marked VERIFIED.

Legend
- **VERIFIED** = I read the source file (or the repo tree / API metadata) myself.
- **UNVERIFIED** = from a search-result listing, a README claim I did not check against code, or an inference.
- "Last push" is the repository-level `pushed_at` from the GitHub API, not the date the specific skill last changed.
- The description of three-color-rule itself is taken from the brief; I did not audit that repo.

---

## 0. Bottom line

Most of what three-color-rule does exists somewhere else, and three skills overlap its core idea directly:

1. **jakubkrehel/skills `better-colors`** (MIT, ~12.9k stars) has a section literally titled "One colored action per view", requires `path/to/file:line` in findings, forbids reporting unmeasured contrast, and says a color must not be absent where its meaning occurs. This is the closest conceptual twin.
2. **Leonxlnx/taste-skill** (MIT, ~122k stars) ships 64 palettes with `bg / surface / ink / muted / accent / accentInk`, tagged by trade, states "One accent at most ... the primary button (the only filled accent)", and has a machine gate that fails a page when one action is repeated on a screen.
3. **nextlevelbuilder/ui-ux-pro-max-skill** (MIT, ~155k stars) ships 194 palettes that each contain both a Primary and a separate Accent/CTA color, machine-validated for WCAG contrast in CI, plus a rule "Each screen should have only one primary CTA".

What I did not find anywhere: a palette library where brand and accent are two distinct roles **and** a script checks hue distance between them; a counted budget of the form "one filled accent + N small marks per screen"; and a static audit whose three finding types are specifically "accent missing / accent overused / color with no role".

---

## 1. Per-skill findings

### 1.1 anthropics/skills: theme-factory, frontend-design, brand-guidelines

- Repo: https://github.com/anthropics/skills (last push 2026-11-16, ~201k stars). VERIFIED.
- License: `skills/theme-factory/LICENSE.txt` is Apache 2.0. VERIFIED. The other two say "Complete terms in LICENSE.txt"; I did not open those files. UNVERIFIED (probably the same).

**theme-factory**
- Palettes: 10 themes, one markdown file each in `themes/`. VERIFIED (tree listing).
- Structure: 4 named hex colors plus two fonts, roles described in prose. Example (ocean-depths.md): "**Teal**: `#2d8b8b` - Accent color for highlights and emphasis" and a "Secondary accent". No fixed schema, no light/dark pair. VERIFIED.
- Validation: none. The only instruction is "Ensure proper contrast and readability". No script in the folder. VERIFIED.
- Accent limit / one primary action: none. VERIFIED.
- Audit mode, file:line: none. VERIFIED.
- Contrast computation: none. VERIFIED.
- Target is slide decks first ("To apply consistent, professional styling to presentation slide decks"). VERIFIED.
- Better than three-color-rule: fonts paired with each theme; a visual showcase PDF.

**frontend-design**
- No palettes, no scripts (folder contains only SKILL.md and LICENSE.txt). VERIFIED.
- Relevant lines: "describe the core base palette as 4–6 named hex values"; "Spend your boldness in one place"; it asks the model to identify "the design's primary job, as a proposal" and "confirm with the client". VERIFIED.
- No accent budget, no contrast computation, no audit. VERIFIED.
- Better: explicit list of AI-default looks to avoid (e.g. "a near-black background with a single bright acid-green or vermilion accent"); typography and copy guidance.

**brand-guidelines**
- Anthropic's own brand only: 4 main colors and 3 accents ("Orange: `#d97757` - Primary accent"). It tells the model to cycle through three accents for shapes, which is the opposite of an accent budget. VERIFIED. Not a competitor.

### 1.2 nextlevelbuilder/ui-ux-pro-max-skill

- Repo: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill. MIT. Last push 2026-11-27. ~155k stars. VERIFIED.
- Palettes: `data/colors.csv` has 194 data rows; SKILL.md says "194 product palettes". VERIFIED.
- Structure (CSV header): `Product Type, Primary, On Primary, Secondary, On Secondary, Accent, On Accent, Background, Foreground, Card, Card Foreground, Muted, Muted Foreground, Border, Destructive, On Destructive, Ring, Notes`. VERIFIED.
- Accent / CTA color: yes, a separate Accent next to Primary, and notes name it as the CTA: "Trust blue + orange CTA contrast [Accent adjusted from #F97316]". VERIFIED. This is the same brand-versus-action split as brand/spark.
- Light/dark: one row per product type (some rows are dark by design); a dark variant is derived at runtime by `_derive_dark_palette` in `scripts/design_system.py`. VERIFIED.
- Grouped by purpose: yes, keyed by product type (SaaS, E-commerce, Financial Dashboard, ...). VERIFIED.
- Validated by script: yes. `src/ui-ux-pro-max/scripts/validate_data.py` defines `COLOR_CONTRAST_PAIRS` ("On Accent": ("Accent", "normal-text", 4.5), "Foreground": ("Background", ...), "Ring": ("Background", "non-text-focus-indicator", 3.0), 8 pairs in total) and reports e.g. "contrast {ratio:.2f}:1 is below {minimum:.1f}:1". A pytest file (`test_core_data_quality.py`) asserts the same pairs and `.github/workflows/tests.yml` runs pytest. 56 rows carry an "adjusted from" note, i.e. colors were changed to pass. VERIFIED.
- Hue-distance check between Primary and Accent: none found; the only extra color check is "Destructive token is success green". VERIFIED.
- Accent limit / one primary action: `references/quick-reference.md`: "`primary-action` - Each screen should have only one primary CTA; secondary actions visually subordinate (Apple HIG)". It is one line among 141 guidelines, not tied to the accent color, not counted or enforced. VERIFIED.
- Audit mode with file:line: none found in SKILL.md or the scripts I read; the scripts search the CSV database and generate a design system. VERIFIED for the files read (SKILL.md, core.py and design_system.py greps, references); I did not read every script line by line.
- Contrast: WCAG 2 relative luminance in Python, used for data validation and for runtime choices (`_contrast_ratio`). No APCA. VERIFIED.
- Better than three-color-rule: about 4x the palettes with 16 tokens each (card, muted, border, destructive, ring); CI-enforced contrast on 8 pairs per palette; searchable by product type; fonts, landing patterns, stack guidance; huge adoption.

### 1.3 dominikmartn/hue

- Repo: https://github.com/dominikmartn/hue. MIT. Last push 2026-11-10. ~970 stars. Version 1.2.0. VERIFIED.
- What it is: a meta-skill that generates a design-language skill for a brand ("Meta-skill that generates new design language skills"). VERIFIED.
- Palettes: no palette library. 17 example brands under `examples/`, each a `design-model.yaml` with full ramps and light/dark semantic maps (background, text1, text2, accent, accent_soft, ...). VERIFIED (tree + atlas example).
- Accent rule: "**Accent restraint** — reproduce how sparingly the brand uses color. Don't add color that isn't there." and "Every color must have a *role*, not just a hex code." Qualitative; no count, no tie to one action. VERIFIED.
- Validation: `scripts/validate.mjs`, "Zero runtime dependencies", 8 checks including "contrast      WCAG contrast of text1/text2 on background, both modes" (text1 4.5 ERROR, text2 3.0 WARN). It also flags undefined `var(--token)` and orphan CSS classes, with line numbers for placeholders ("first at line ${line}"). Accent contrast is not checked. VERIFIED.
- Audit of an existing site for accent use: no. The validator checks hue's own generated output. VERIFIED.
- Contrast: WCAG 2 in Node; SKILL.md also says "Mentally verify contrast", which is weaker. VERIFIED.
- Better: light and dark modes for every model; extracts a real brand's computed styles through Chrome DevTools; full component library and landing page previews; a zero-dependency Node validator already exists here.

### 1.4 jmsktm/claude-settings: color-palette-generator

- Repo: https://github.com/jmsktm/claude-settings, file `skills/color-palette-generator/SKILL.md`. No LICENSE at repo root (404) and the API reports none. Last push 2026-01-22. 10 stars. VERIFIED.
- Single 197-line SKILL.md, no scripts, no data. VERIFIED.
- Palettes shipped: none; it describes workflows. VERIFIED.
- Accent rule: "Use 60-30-10 rule (60% primary, 30% secondary, 10% accent)". No count, no single-action tie. VERIFIED.
- Audit: "Workflow 4: Accessibility Audit" on a palette (color pairs), not on files; no file:line. VERIFIED.
- Contrast: "Calculate contrast ratios (WCAG 2.1)" done by the model with no script. VERIFIED.
- Better: nothing material; broader export formats are mentioned (Tailwind/CSS/Figma variables).

### 1.5 nhatmobile1/claude-skills: color-palette

- Repo: https://github.com/nhatmobile1/claude-skills, folder `skills/color-palette`. No LICENSE at root (404), API reports none. Last push 2026-07-06. 2 stars. VERIFIED.
- Palettes: SKILL.md claims "60+ curated palette examples by domain"; the reference file has 23 "What makes it effective" blocks, so the count of distinct palettes is lower or differently counted than claimed. VERIFIED (the count of 23 blocks; I did not hand-count every palette).
- Structure: free-form markdown lists (Primary, Secondary, "Accent 1 / Accent 2 / Accent 3", neutrals), not a fixed schema; several palettes have three accents. VERIFIED.
- Validated by script: no. Palettes are listed in markdown; the scripts check a pair you pass in. VERIFIED.
- Scripts: `check_contrast.py` (WCAG 2 relative luminance, one pair per call) and `generate_palette.py` (scales, complementary/triadic/analogous). Python stdlib. VERIFIED.
- Accent rule: "Apply 60-30-10 rule: Use for only 10% of the design" and "Use for: CTAs, highlights, badges, notifications". A percentage, not a count, and not one action. VERIFIED.
- Audit with file:line: no. VERIFIED.
- Better: scale generation (50-950) and harmony generation from one brand color; an "Anti-AI checklist".

### 1.6 a-ng-d: UI Color Palette skills (audit-palette)

- Repos: https://github.com/a-ng-d/skills-ui-color-palette (skills source) and https://github.com/a-ng-d/claude-ui-color-palette (Claude Code plugin). Both MIT, default branch `master`, last pushes 2026-11-15 and 2026-11-16. VERIFIED.
- What it is: 14 skills that drive a hosted MCP server. `.mcp.json` points to `https://mcp.ui-color-palette.com/mcp`. The skills are free and MIT, but they depend on a remote service; I did not check the service's terms. VERIFIED (dependency), UNVERIFIED (service pricing/terms).
- audit-palette: "Audit color pairs for contrast compliance against WCAG 2.2 and APCA standards." It audits shades of a generated palette against white and black text, using server-computed values: "**Do NOT recalculate contrast — just read the values.**" VERIFIED.
- Palettes shipped: none; palettes are generated as shade ramps per theme. VERIFIED.
- Accent limit / one primary action: none in audit-palette; build-color-system maps semantic tokens to shades. VERIFIED for audit-palette and the first part of build-color-system; other skills only seen in the tree.
- Audit with file:line: no; it audits palette data, not source files. VERIFIED.
- Better: APCA as well as WCAG; perceptual shade scaling; export to Figma, Penpot, Sketch, Framer; semantic token code generation.

### 1.7 curiositech/some_claude_skills: color-contrast-auditor, design-accessibility-auditor

- Repo: https://github.com/curiositech/some_claude_skills. MIT. Last push 2026-11-27. ~280 stars. VERIFIED.
- color-contrast-auditor: SKILL.md plus `references/safe-color-pairs.md`; no scripts. It gives the luminance formula as JavaScript inside the prompt and a grep one-liner to find colors; the model does the arithmetic. Report table uses a prose "Location" column ("Hero tagline"), not file:line. VERIFIED.
- "Pre-Calculated Safe Color Pairs" is a table of single colors against white/black with ratios, not role-based palettes, and there is no script that checks the table. VERIFIED.
- design-accessibility-auditor: WCAG 2.1 contrast, touch targets, focus indicators; "**Always calculate contrast ratios** - never use hardcoded values". No scripts. VERIFIED.
- Accent limit / one action: none in either. VERIFIED.
- APCA: not used. VERIFIED.
- Better: color-blindness simulation is in scope; covers touch targets and focus, which three-color-rule does not.

### 1.8 georgekhananaev/claude-skills-vault: color-accessibility-audit

- Repo: https://github.com/georgekhananaev/claude-skills-vault, folder `.claude/skills/color-accessibility-audit`. MIT. Last push 2026-11-22. 32 stars. VERIFIED.
- Scripts: `contrast_check.py`, `scan_css.py`, `scan_js.py`, `scan_svg.py`, `scan_tailwind.py`. The ones I opened import only the Python standard library. VERIFIED (contrast_check.py and scan_css.py imports; the other three seen in the tree only).
- `scan_css.py`: "Parses CSS rules and extracts color + background-color pairs per selector", "Resolves CSS custom properties (--var)", "Provides auto-fix suggestions (The Fixer)". It reports by selector. VERIFIED.
- `scan_js.py`: SKILL.md says it "Reports exact line numbers and key paths for each issue" and scans directories with `--recursive`. VERIFIED in SKILL.md; I did not read scan_js.py itself.
- Contrast: WCAG 2 in Python with an automatic fixer (binary search on lightness, hue preserved) and CVD simulation for protanopia, deuteranopia, tritanopia. No APCA. VERIFIED.
- Palettes: none. Accent limit / one action: none. VERIFIED.
- Better: resolves `var()` chains and pairs text with its background per selector (a real contrast audit of CSS, not just a color inventory); Tailwind, JS/TS theme and SVG scanners; automatic nearest-passing color; color-blindness simulation.

### 1.9 accesslint/claude-marketplace: contrast-checker

- `accesslint/claude-marketplace` now redirects to https://github.com/AccessLint/skills (API returns "Moved Permanently"). README states MIT; the API license field is empty. Last push 2026-08-25. VERIFIED.
- **The contrast-checker skill no longer exists on main.** The current tree has five skills: accessibility-audit, -diff, -fix, -inspect, -scan. The CHANGELOG lists it only in the initial release ("contrast checker skill, use-of-color skill, ..."), and the commit that touched its path last is "Slim plugin to audit-and-fix skill + multi-file reviewer" (2026-04-25). VERIFIED.
- Old version (read at commit 990c96d): analysed color pairs in source files via MCP tools `mcp__accesslint__calculate_contrast_ratio`, `analyze_color_pair`, `suggest_accessible_color`; "File paths are REQUIRED". VERIFIED.
- Current replacement, `accessibility-scan`: runs `@accesslint/cli` against a rendered page and reports "selector verbatim, plus `file:line (symbol)` if `source` is present. Don't fabricate." Evidence includes "contrast ratio". VERIFIED.
- Palettes: none. Accent rule: none. VERIFIED.
- Better: contrast measured on the live DOM after JS runs, with source mapping to file:line when available; a published benchmark folder; full WCAG 2.2 rule engine.

### 1.10 pbakaus/impeccable

- Repo: https://github.com/pbakaus/impeccable. Apache-2.0. Last push 2026-11-28. ~118k stars. VERIFIED.
- Palettes: no palette library in the skill folder (tree checked). VERIFIED.
- Color guidance (`reference/colorize.md`): "Build roles, not a bag of swatches"; "Keep the primary action easy to find; do not spend its color on decoration."; "Let the strongest color own a deliberate region or role instead of scattering tiny accents."; "Every color has a stable role or a world-specific atmospheric purpose." It explicitly rejects a fixed ratio: "rather than a fixed percentage rule". `distill.md`: "ONE primary action, few secondary actions". `quieter.md`: "use color as accent (10% rule)". VERIFIED.
- No counted accent limit; the accent is not tied by rule to exactly one action. VERIFIED for the files read (SKILL.md, colorize, audit, foundations, greps of critique, craft-floor, new-work, mode-persuade, polish, distill, quieter).
- Audit: `reference/audit.md` requires "**Location**: Component, file, line" and P0-P3 severity. VERIFIED.
- Detector: a compiled CLI (`scripts/impeccable detect`, Rust crates in the repo) with 62 rules in `crates/live/assets/antipatterns.json`, including `low-contrast` ("Text does not meet WCAG AA contrast requirements (4.5:1 for body, 3:1 for large text)"), `gray-on-color`, `ai-color-palette`, and `design-system-color` ("A literal color is outside the DESIGN.md palette ... should be an intentional design-system addition rather than drift"). The repo has SARIF and GitHub-annotation output modules. VERIFIED (rule list, file names); I did not run the binary or read the Rust contrast code.
- No rule for accent overuse or multiple filled CTAs in the 62-rule list. VERIFIED.
- Better: a real detector with dozens of test fixtures for contrast edge cases (text over images, gradients, disabled controls); `design-system-color` already does "color with no role" against a declared palette; OKLCH guidance; installs into about 15 agent harnesses.

### 1.11 Leonxlnx/taste-skill

- Repo: https://github.com/Leonxlnx/taste-skill. MIT. Last push 2026-11-26. ~122k stars. VERIFIED.
- Palettes: `skills/taste-skill/library/palettes.json`, 64 entries. VERIFIED.
- Structure: `id, name, tags, trades, bg, surface, ink, muted, accent, accentInk, fields (optional alternate grounds), note, seenIn`. Example note: "Blue is the colour of text links and the one button, and nothing else is tinted." Tags include `mono-accent` (11), `light-neutral` (18), `dark-neutral` (10). VERIFIED.
- One chromatic accent per palette; there is no separate brand color. VERIFIED.
- Grouped by purpose: yes, `trades` per palette (agency, retail, restaurant, fintech, saas, devtool, clinic, ...), and `start.mjs deal --trade <trade>` deals "three palettes made for the trade". VERIFIED.
- Validated by script: partly. No CI test checks palettes.json (the workflow checks frontmatter, UTF-8, and that scripts parse). At use time `start.mjs` filters (`paletteOk`: low-chroma ground, no violet accent) and repairs contrast (`color.contrast(accent, p.accentInk || bg) >= 4.5 ? ... : buttonInk(...)`; muted grey mixed until 4.6:1). My own computation over the JSON: all 64 pass 4.5:1 for accentInk on accent and for ink on bg. VERIFIED (code and my computation), but "machine-checked in the repo" would be an overstatement.
- Accent limit: `references/system.md`: "**One accent at most,** ... the primary button (the only filled accent), the focus ring, links, state in visuals, small marks and the one brand band; under 3% of a screen elsewhere; its label 4.5:1 on it and it 3:1 on the ground." and "The interface stays 90 to 95% neutral". VERIFIED. This is very close to "one spark-filled element plus small marks".
- Machine enforcement of action discipline: gate checks `action-repeat` ("one action on three controls or more on one screen (FAIL); on two on a desktop first screen (WARN)"), `action-count`, `button-styles` ("one button pair"), `text-contrast` ("body text 7:1, captions, labels and muted lines 4.5:1"), `button-contrast`. VERIFIED (check tables in consistency.mjs; I did not run it). It counts repeated actions, not accent-filled elements; I found no check id containing "accent".
- Audit with file:line: the gate runs on the rendered page and reports selectors, screenshots and rects, not source file:line. VERIFIED for the finding objects I saw (`sel`, `rects`, `msg`).
- Contrast: WCAG 2 ratios on rendered text, including pixel reads over pictures. No APCA seen. VERIFIED (comments and thresholds).
- Scope: builds whole landing pages (photos, effects, copy linting); color is one part. VERIFIED.
- Better: stricter body contrast (7:1); gate measures the rendered page at several widths; palettes carry provenance (`seenIn`) and a usage note; `brand` command accepts the client's own colors; history file avoids dealing the same palette twice.

### 1.12 Emil Kowalski: emilkowalski/skills

- Repo: https://github.com/emilkowalski/skills. MIT. Last push 2026-11-15. Public. VERIFIED.
- 20 skills, almost all about motion (animate, choreograph, gestures, animation-performance, ...). In `emil-design-eng` and `apple-design` the only color mentions are about transitions, vibrancy and `prefers-contrast`. VERIFIED (tree + greps of those two files).
- No palettes, no accent rules, no contrast computation. Not a competitor in this space. VERIFIED for the two files read; other skills judged from names only (UNVERIFIED).

### 1.13 Additional skills found

**jakubkrehel/skills: better-colors** (https://github.com/jakubkrehel/skills, MIT, last push 2026-11-19, ~12.9k stars). VERIFIED. This one matters most.
- "Builds and checks color systems by generating palettes, naming semantic tokens, converting between formats and measuring contrast."
- Accent tied to one action: SKILL.md: "When filled color encodes primary emphasis, one primary action gets it and peers stay neutral." `color-usage.md` has a heading "## One colored action per view" with a three-filled-buttons counter-example.
- Accent missing: "A color must not be *absent* where its meaning occurs. If the accent means interactive, an interactive element rendered neutral is just as misleading."
- Limit on colors: "One neutral ramp, one accent ramp and only the status ramps the product actually renders ... A second accent hue earns its place only when two things must be distinguishable at a glance."
- Hue distance: "A status hue within `15°` of the accent hue | Move it at least `15°` away" (status versus accent, as prose).
- Honest contrast: "Never report a contrast value you did not measure"; "Report every check you could not run as `Not verified`."
- Audit format (`reporting.md`): "`Location` is `path/to/file:line`", severity HIGH/MEDIUM/LOW, ends with Block or Approve.
- Contrast: WCAG 2 and APCA thresholds in `contrast.md`.
- No shipped palettes and no scripts in the folder (tree: six markdown files and an agents yaml). No numeric "plus two marks" budget. One accent role, not brand + spark.

**GithubAnant/skills: 60-30-10-color** (https://github.com/GithubAnant/skills, MIT, last push 2026-11-13, 0 stars). VERIFIED.
- "Reserve it for the single most important interactive element per view."; fix table: "Reduce accent usage to 1–2 elements per page"; "never introduce a 4th base color here".
- Prose only: no palettes, no script, no audit format, contrast checked "with WebAIM".

**meodai/skill.color-expert** (https://github.com/meodai/skill.color-expert, CC-BY-4.0, last push 2026-10-21, ~680 stars). VERIFIED for SKILL.md greps and tree.
- A color-science knowledge base (OKLCH, APCA, token graphs: "`accent := mostVivid(palette, { against: surface, minContrast: 4.5, not: [error, success] })`"). No accent budget, no palettes library, no file:line audit. Much deeper on color science than three-color-rule.

**Seen in search listings only, not read (UNVERIFIED):** curiositech `color-theory-palette-harmony-expert` (present in the tree, not read), jezweb/claude-skills color-palette, sanky369 color-system, flitzrrr color-theory, intense-visions harness-engineering design-palette-construction ("60-30-10 as a surface-area budget" per a search summary), Kimberloyd `color-60-30-10`, nickcrew color-palette. At least a dozen SKILL.md files on GitHub mention 60-30-10 (GitHub code search result list, VERIFIED as a list; contents UNVERIFIED).

---

## 2. Feature comparison

Y = present, P = partial, N = absent, in the sources I read. "3CR" column is from the brief, not audited.

| Feature | 3CR (claimed) | better-colors | taste-skill | ui-ux-pro-max | impeccable | hue | georgekh. audit | AccessLint (current) | a-ng-d | theme-factory | nhatmobile1 | jmsktm | curiositech | 60-30-10-color |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Ships ready palettes (count) | 50 | N | 64 | 194 | N | N (17 example models) | N | N | N (generated) | 10 | P (markdown, ~23-60) | N | N (pair table) | N |
| Palette has fixed machine-readable schema | Y | - | Y (JSON) | Y (CSV, 16 tokens) | - | Y (YAML models) | - | - | Y (API) | N | N | - | N | - |
| Brand color and action/accent color as separate roles | Y | N (one accent) | N (one accent) | Y (Primary + Accent) | P (roles, not fixed) | N | - | - | P (user-defined) | P (accent + secondary accent) | P (several accents) | P | - | N |
| Palettes grouped by purpose | Y | - | Y (trades) | Y (product type) | - | - | - | - | - | P ("Best used for") | Y (domain) | - | - | - |
| Palette contrast checked by a script in the repo | Y | - | P (runtime repair, no CI test) | Y (pytest in CI, 8 pairs) | - | P (generated output, text only) | - | - | P (server-side) | N | N | - | N | - |
| Hue-distance check brand vs accent | Y | P (status vs accent 15°, prose) | P (runtime, inverse ground only) | N | N | N | N | N | N | N | N | N | N | N |
| Rule: accent only for one primary action | Y | Y ("One colored action per view") | Y ("the only filled accent") | P (one primary CTA; not tied to accent) | P (qualitative) | P ("accent restraint") | N | N | N | N | P (10%) | P (10%) | N | Y (prose) |
| Counted accent budget per screen | Y (1 + 2 marks) | P (one) | P (one filled, <3% elsewhere) | N | N | N | N | N | N | N | N | N | N | P ("1–2 elements per page") |
| Machine check of action/accent overuse | P? (audit by model + color-listing script) | N | Y (action-repeat, action-count on rendered page) | N | N | N | N | N | N | N | N | N | N | N |
| "No fourth color" / color must have a role | Y | Y (one accent ramp) | Y (one accent at most) | N | Y (`design-system-color` rule) | Y (prose) | N | N | N | N | N | N | N | Y |
| Asks the one-action question first, states assumption | Y | N | N | N | P (mode Persuade; "ask only when ...") | N | N | N | N | N | N | N | N | N |
| Audit mode reporting file:line | Y | Y (required format) | N (selectors, screenshots) | N | Y (file, line; SARIF) | N | P (scan_js line numbers; CSS by selector) | Y (when source map present) | N | N | N | N | N (prose location) | N |
| Audit finds accent *missing* | Y | Y (prose rule) | N | N | N | N | N | N | N | N | N | N | N | N |
| Contrast computed by code, WCAG 2 | Y | N (model measures) | Y | Y | Y | Y | Y | Y | Y (server) | N | Y | N | N (formula in prompt) | N |
| APCA | N | Y (thresholds) | N | N | N | N | N | N | Y | N | N | N | N | N |
| Refuses to report unmeasured contrast | Y | Y | n/a | n/a | n/a | N ("mentally verify") | n/a | Y ("Don't fabricate") | Y | N | N | N | Y ("never use hardcoded") | N |
| Dependency-free local script | Y (Node) | N | N (needs a browser for the gate) | Y (Python) | N (binary) | Y (Node; optional npx js-yaml) | Y (Python) | N (npx CLI/MCP) | N (remote MCP) | N | Y (Python) | N | N | N |
| Light and dark variants | ? (not stated) | Y | P (grade) | P (derived) | Y (guidance) | Y | - | - | Y | N | P | P | - | P |
| Auto-fix suggestion for failing pair | ? | N (deliberately) | Y (at deal time) | N | N | N | Y | Y | N | N | N | N | Y (model) | N |
| License | free (not checked) | MIT | MIT | MIT | Apache-2.0 | MIT | MIT | MIT (README) | MIT | Apache-2.0 | none stated | none stated | MIT | MIT |

---

## 3. What three-color-rule does that none of the others do

Only items I could check against the sources above. Each is narrow.

1. **Hue distance between brand and accent checked by a script for every shipped palette.** Nobody else does this. ui-ux-pro-max has both colors per palette but only checks contrast. better-colors has a 15° rule, but for status versus accent and as prose. VERIFIED.
2. **A counted budget in the form "one filled accent element per screen plus two small marks".** Others say "one colored action per view" (better-colors), "the only filled accent ... under 3% of a screen elsewhere" (taste-skill) or "1–2 elements per page" (60-30-10-color). The idea is shared; the exact countable form with a marks allowance is not found elsewhere. VERIFIED.
3. **The three-role vocabulary where brand and spark are both chromatic, and spark is forbidden from being identity.** taste-skill and better-colors use a single accent that is also the brand color. ui-ux-pro-max has Primary + Accent but no rule keeping Accent off non-action elements. VERIFIED.
4. **An audit whose finding classes are exactly "accent missing, accent overused, color without a role", reported as file:line.** better-colors covers the same three ideas in prose and requires file:line, so this is a difference of packaging and focus, not of concept. impeccable covers "color without a role" by detector. VERIFIED.
5. **Gating color assignment on one explicit question (the single visitor action) and stating the assumption if unanswered.** frontend-design asks for "the design's primary job" and impeccable's Persuade mode centers "the action", but none makes it the precondition for assigning the accent. VERIFIED for the files read.

Things that are **not** unique, despite looking like it:
- Machine-checked palettes: ui-ux-pro-max does it at 4x the scale and in CI.
- Purpose-grouped palettes with bg/ink/accent: taste-skill (64) and ui-ux-pro-max (194).
- Accent reserved for the primary action: better-colors, taste-skill, 60-30-10-color.
- "No fourth color": 60-30-10-color says it in almost those words; impeccable enforces a declared palette.
- file:line audit: better-colors, impeccable, AccessLint.
- Contrast only for known values: better-colors ("Never report a contrast value you did not measure").
- Dependency-free script that computes contrast: hue (Node), georgekhananaev and nhatmobile1 (Python), ui-ux-pro-max (Python).

---

## 4. What others do that three-color-rule does not

(From the brief's feature list; if three-color-rule already does one of these, discard that line.)

- **Pair text with its actual background from CSS and resolve `var()` chains** (georgekhananaev `scan_css.py`). A script that lists colors and computes contrast for given pairs is weaker than one that finds the pairs.
- **Measure contrast on the rendered page**, including text over images and gradients (taste-skill gate, AccessLint, impeccable detector, hue with DevTools).
- **Machine-detect repeated or competing actions on a screen** (taste-skill `action-repeat`, `action-count`). If three-color-rule's audit relies on the model reading code, this is a real gap.
- **APCA** in addition to WCAG 2 (a-ng-d, better-colors, meodai).
- **Automatic nearest-passing color** for a failing pair (georgekhananaev, AccessLint old skill, taste-skill at deal time).
- **Color-blindness simulation** (georgekhananaev, curiositech).
- **Full token sets**: surface/card, muted text, border, destructive, focus ring (ui-ux-pro-max 16 tokens; taste-skill 6 + fields). Four fields leave muted text, borders, error and focus states undefined.
- **Dark mode** as a first-class output (hue, better-colors, a-ng-d, ui-ux-pro-max derived).
- **Ramps/scales** from one brand color (nhatmobile1, a-ng-d, better-colors).
- **Extraction from a real brand site** (hue).
- **Palette provenance and anti-repeat** (taste-skill `seenIn`, history file).
- **CI on the data** (ui-ux-pro-max pytest workflow). The brief says palettes are machine-checked by a build check; whether that runs in CI is not known to me.
- **OKLCH-based construction** (impeccable, better-colors, meodai, taste-skill internals).
- **SARIF / GitHub annotations output** (impeccable).
- **Tailwind class and JS/TS theme scanning** (georgekhananaev).
- **Typography, layout, copy, motion** (frontend-design, impeccable, taste-skill, ui-ux-pro-max). Out of scope by design, but it is why users install those instead.

---

## 5. The three most likely "this already exists" objections

**Objection 1: "This is the 60-30-10 rule / 'one primary CTA' rule. Every design skill already says it."**
Honest answer: mostly true. ui-ux-pro-max: "Each screen should have only one primary CTA". better-colors: "One colored action per view". taste-skill: "the primary button (the only filled accent)". 60-30-10-color: "Reserve it for the single most important interactive element per view." The principle is not new and should not be presented as new. The defensible difference is that those are single lines inside large skills (or prose-only skills), while three-color-rule makes it a countable limit with a dedicated audit. taste-skill is the exception: it enforces action discipline by machine on the rendered page, which is stronger than a model-read audit.

**Objection 2: "ui-ux-pro-max already ships 194 validated palettes with a CTA accent; taste-skill ships 64 by trade. Why 50 more?"**
Honest answer: on palette count, token coverage, CI and adoption, three-color-rule loses. The only differences I could verify: (a) hue distance between brand and accent is checked, which neither competitor does; (b) four fields is easier to apply to an existing page than sixteen; (c) taste-skill palettes have one accent and no separate brand color. If the pitch is "validated palettes", it is not unique. If the pitch is "palettes where brand and action color are guaranteed distinguishable", it is, narrowly.

**Objection 3: "better-colors (and impeccable) already audit color roles with file:line and refuse to invent contrast numbers."**
Honest answer: true for better-colors on every conceptual point: one colored action per view, color must not be absent where its meaning occurs, one accent ramp, `path/to/file:line`, "Never report a contrast value you did not measure", plus APCA. impeccable adds a compiled detector with `low-contrast` and `design-system-color` rules. What better-colors lacks is any shipped palette, any script, a brand/accent split, and the first-question protocol; what impeccable lacks is an accent-overuse rule. So three-color-rule is a narrower, self-contained bundle (rule + palettes + script) of ideas that exist separately in more popular skills. That is a packaging claim, not a novelty claim.

---

## 6. Things I could not confirm

- Whether the remaining a-ng-d skills (scale-palette, generate-semantic-code, report-palette) contain any accent-usage rule: not read.
- Whether `scan_js.py`, `scan_svg.py`, `scan_tailwind.py` in georgekhananaev's skill work as SKILL.md says: not read.
- Whether impeccable's detector reports source line numbers for `low-contrast` in static files: the audit format requires file and line and SARIF output exists, but I did not run the binary or read the Rust code.
- License files for anthropics `frontend-design` and `brand-guidelines`: not opened.
- The unread skills listed at the end of 1.13.
- Cursor rules (`.cursorrules` / `.mdc`): I searched GitHub for SKILL.md files only; I did not survey Cursor rule collections, so equivalents may exist there.
- Any claim about three-color-rule itself.
