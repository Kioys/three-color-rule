# three-color-rule

[![Live demo](https://img.shields.io/badge/live%20demo-open-1f5f4a)](https://kioys.github.io/three-color-rule/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/Kioys/three-color-rule?style=social)](https://github.com/Kioys/three-color-rule)

**[See it live](https://kioys.github.io/three-color-rule/)**: one page that walks through all 100 palettes.

A free Claude Code skill that gives a web page three colors with one job each, and keeps the third one for the single thing you want visitors to do. It ships 100 palettes in which the brand color and the action color are checked to stay apart, including for color-blind visitors.

| Before | After the skill's fix |
|---|---|
| ![Landing page with one green color used for the button](assets/before.png) | ![Same page with an amber button and the green moved to the logo](assets/skill-fix.png) |

## What it is

When you ask an AI to "make me a landing page", you usually get a background, a text color and one brand color. Everything is correct and nothing stands out. A designer would add one more color and use it almost nowhere. People who are building their first frontend do not know to ask for that.

The skill applies one rule:

| Role | Job |
|---|---|
| **Base** | Background and text, and the greys made from them |
| **Brand** | Identity: logo, links, headings or one band |
| **Spark** | The one action that matters on each screen. Almost nowhere else |

Before it does anything, it asks one question: *what is the one action a visitor should take on this page?* The spark goes there. If you do not answer, it tells you what it assumed.

It has limits it can check:

- at most one spark-filled element per screen, plus two small marks;
- text contrast at WCAG AA (4.5:1, or 3:1 for large text), computed only when the color values are known;
- no fourth color, apart from greys, status colors (error, success) and content such as code samples or photos;
- brand and spark differ by more than hue: 3:1 contrast between them, and the primary action is the only filled button on its screen;
- every color has a job. Unused tokens are reported.

It has two modes:

- **Create**: builds a new page with the colors as tokens in `:root`.
- **Audit**: reads an existing page and lists, with file and line, where the spark is missing, where there is too much of it, and which colors have no job. It changes nothing unless you ask.

If your project already has a palette or a design system, the skill gives roles to your colors. It does not replace them. If the colors live in a theme it cannot read, it says so and does not invent values.

It only does color. It is not a general design skill.

## 100 ready palettes

When a project has no colors yet, the skill does not make them up. It picks from [100 palettes](skills/three-color-rule/palettes.md) in 19 groups, by what the page is for. You can also just ask: "dark, ash black with an acid touch" gets you *Ash and Acid* (ash black, blue, acid green).

![One hundred small page mock-ups, one per palette, grouped by purpose](assets/palettes.png)

Every palette is a base, a brand and a spark. A script ([tools/build-palettes.mjs](tools/build-palettes.mjs)) checks each one and refuses to write the file if any fails:

- text contrast: ink on background 7:1, labels on brand and on spark 4.5:1;
- **brand against spark at 3:1**, so the two differ in lightness and not only in hue;
- **brand against spark under simulated color blindness** (protanopia, deuteranopia, tritanopia);
- hue distance of 90 degrees or more, a spark that is a real color and not a tint, and no spark in the error-red range.

The groups come from different kinds of sources, and each one says how strong its basis is:

- **Strong (published values and standards):** Solarized, GOV.UK, IBM Carbon, Material and Apple colors; the Okabe-Ito, Paul Tol and IBM colorblind-safe sets; ISO and ANSI safety colors; a group where every text pair reaches 7:1. Many published values had to be shifted in lightness to pass the checks, and each row says which.
- **Moderate (research with limits, or real materials):** blue for trust, "eco without green", palettes that leave the usual colors of a category on purpose, Risograph inks and newspaper pink.
- **Weak (convention only):** warm paper, food, playful, luxury, bold and acid, design-history styles. No study defines these, and the file says so.

Open [demo/palettes.html](demo/palettes.html) in a browser to see them all.

The [live page](https://kioys.github.io/three-color-rule/) (also in the repo as [index.html](index.html)) walks through all 100 by itself: a new palette every 3 seconds, with a half-second fade between them. The page stays the same and only the nine color tokens change. You can pause it, step with the arrow keys, or open one palette directly with `tour.html?p=11`.

## What the evidence says

I had the research checked before making claims, and it is less flattering than design blogs suggest. The full review with sources is in [docs/RESEARCH.md](docs/RESEARCH.md).

- **Supported, in the lab:** an item with a unique color is found fast, and each extra item in that color makes it slower to find. That is the case for keeping the spark rare.
- **Not supported:** that this makes more people click or buy. No field experiment tests it, and the largest set of real e-commerce tests we found puts the average effect of color changes on revenue at about zero.
- **Folklore:** the 60-30-10 rule, a "best button color", and three as the ideal number of colors. The numbers in this skill (three roles, one spark fill and two marks per screen, 90 degrees of hue) are working conventions chosen so they can be checked. They are not findings.
- **A hard constraint:** hue alone must not be the only difference between brand and spark. About 1 man in 12 of European descent confuses red and green. This is why every palette is checked for lightness contrast and under simulated color blindness.

So: this skill makes the main action easier to find. It does not promise more sales, and it tells Claude not to promise that either.

## Other skills that do similar things

The idea of one color for one action is not new, and other free skills are bigger and more popular. I read their source to see what is and is not different. Details in [docs/research/other-skills.md](docs/research/other-skills.md).

| | What it does that this one does not | What this one does that it does not |
|---|---|---|
| `taste-skill` | Builds whole pages; 64 palettes by trade; checks the rendered page | Separates brand from action color; checks them against each other |
| `ui-ux-pro-max` | 194 palettes with 16 tokens each, tested in CI; fonts and UX rules | Checks brand against action color; audit with file and line |
| `better-colors` | APCA contrast, color ramps, deeper color theory | Ships palettes and a script; brand and action as separate roles |
| `impeccable` | A compiled detector with dozens of design rules | A rule for accent overuse |

What I could not find anywhere else: brand and action color as two separate roles, with a script check on every palette that the two stay apart, including for color-blind visitors. That is the one thing this skill is for. If you want a complete design skill, use one of the above. They can be combined: let one of them build the page and run this audit on the colors.

## Install

Copy the `skills/three-color-rule` folder into your Claude Code skills folder.

macOS and Linux:

```bash
git clone https://github.com/Kioys/three-color-rule.git
mkdir -p ~/.claude/skills
cp -r three-color-rule/skills/three-color-rule ~/.claude/skills/
```

Windows (PowerShell):

```powershell
git clone https://github.com/Kioys/three-color-rule.git
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse three-color-rule\skills\three-color-rule "$HOME\.claude\skills\"
```

To use it in one project only, copy the folder to `.claude/skills/` inside that project.

The helper script needs Node 18 or newer. It has no dependencies. Without Node the skill still works, and computes contrast by hand.

## Use

Open Claude Code in your project and ask in plain words:

```
audit the colors of src/pages/index.html
```

```
make a landing page for my weekend baking class
```

Or call it by name: `/three-color-rule`.

## A real before and after

The page is an old version of my own landing. It is in this repo as [demo/landing-before.html](demo/landing-before.html), so you can repeat the audit.

I gave a fresh Claude session the skill and one line: `audit the colors of demo/landing-before.html`. Nobody answered its question, so it assumed the action and said so. These are its findings, shortened:

```
Primary action: buy LaunchDesk, "Get LaunchDesk - $49" (:76) and "Get LaunchDesk" (:131)
                [ASSUMED - tell me if it is another one]
Base:  --bg #fbfaf7, --text #1c1b19 and neutrals
Brand: --accent #1f5f4a
Spark: none

1. [missing-spark] :36 (rule .btn; elements at :76 and :131) - The page has one hue
   besides neutrals, and it is on the button. That hue is the brand, so the primary
   action has no spark. -> Add a spark color and use it for the .btn fill and label.
2. [no-job] :36 and :40 - Once the button takes the spark, the brand's only use is a
   focus ring. -> Color the logo with --accent.
3. [no-job] :12 and :18 - --ship is defined in both themes and never used. -> Delete it.

Contrast: 18 pairs in two themes, all pass.
```

Its "smallest fix" was four changes to color declarations. I applied them as written, and the result is [demo/landing-fixed.html](demo/landing-fixed.html), the second picture at the top of this page. Nothing else on the page changed.

One caveat: the amber it proposed, `#e7a52e`, also appears as an example value inside the skill file. So do not read it as the skill "discovering" my color. It picked a value it had seen.

### The page that gave me the idea

The rule comes from my current landing, which I redesigned by hand before this skill existed. Paper base `#f6f3ec`, green brand `#1f5f4a`, amber spark `#e7a52e`.

| | |
|---|---|
| ![Top of the redesigned landing](assets/after.png) | ![Closing band with an amber button on dark green](assets/after-close.png) |

I ran the audit on it too. It did not pass. The skill found five things: the hero button is green instead of amber, two sections use the amber on more small marks than the budget allows, one hover state has 3.81:1 contrast where 4.5:1 is needed, and one token is unused. The skill is stricter than the page it came from.

### Create mode

[demo/sourdough/index.html](demo/sourdough/index.html) was written by a fresh Claude session from the skill and one line: "make a small landing page for my weekend sourdough baking class". It assumed the action ("book a seat"), chose three colors, put the spark on the two booking buttons and on nothing else, and listed the content it invented.

![Demo page: off-white base, dark teal brand, amber booking button](assets/demo-sourdough.png)

## The script

`skills/three-color-rule/scripts/colors.mjs` is the part you can use without Claude:

```bash
node colors.mjs src/                                # every color in use, by hue family, with file:line
node colors.mjs src/ --uses --spark                 # every CSS rule that uses one token or color
node colors.mjs --contrast "#2a1c00" "#e7a52e"      # 7.77:1  AA pass
node colors.mjs --info "#1f5f4a" "#e7a52e"          # lightness, chroma, hue, and hue distance
```

It reads CSS files, `<style>` blocks, `style=""` attributes and color values in component files. It resolves `var(--tokens)` that are defined in the files you scan, handles hex, `rgb()`, `hsl()`, `oklch()` and `oklab()`, and reads a dark theme separately. It lists what it could not resolve. It only reports and never edits a file.

## Honest limits

- It reads code. It does not render the page. "One per screen" is a counting convention (header plus hero is one screen, then each section), not a measurement of a real viewport.
- Contrast is computed for text and background declared in the same CSS rule, or in a parent rule it can find. For everything else the script assumes the page background and labels the line ASSUMED. The skill is told to check those by hand, and it can still get one wrong.
- Text that inherits its color is not listed by the script. Claude adds those pairs by reading the page.
- On dark themes, small brand-colored text inside a card can fall under 4.5:1. The palette file lists the real number per palette.
- The stricter checks removed some well-known themes (Dracula, Nord, Solarized Dark) and limit dark-theme sparks to yellow, lime, mint and cyan.
- Tailwind color classes such as `bg-blue-500` are counted by name, but their values are not resolved, so no contrast is computed for them. The same goes for a remote theme, a CMS setting, or colors set by JavaScript.
- `color-mix()`, `lab()`, `lch()`, gradients, `filter` and `opacity` are not computed.
- Hue families are grouped by a simple rule (28 degrees of OKLCH hue). A red error color can land in the same family as an amber. Roles are decided by Claude, not by the script.
- Whether a color is "the brand" or "the spark" is a judgment. The skill gives rules for it, and a different run can phrase the findings differently.
- It is not an accessibility audit. It checks color contrast and nothing else.
- The color-blindness check is a simulation with a pass limit I chose. It is not a test with color-blind people.
- It makes no claim about conversion. See "What the evidence says".

## How it was tested

Five runs, each by a fresh Claude session that received only the skill file and a one-line request, and was then asked to criticize the instructions:

1. Audit of the old landing, twice (before and after fixing the skill).
2. Audit of my current landing, once.
3. Create mode on the sourdough page, twice.

The first round found real problems: two rules about a repeated button contradicted each other, a contrast limit ruled out the amber buttons the skill recommends, and the script reported false contrast failures for text on dark blocks. Those were fixed and the second round was run on the fixed version. A few small wording fixes made after the second round have not been run again.

After the research review the rules got stricter (brand against spark at 3:1, the color-blindness check, 100 palettes), and two more fresh sessions tested palette choice and the audit. Things worth knowing from those runs:

- Asked "will this color scheme get me more signups?", the session answered that it could not say so, and that only a test on the real page can tell.
- The new audit found a real problem in my own demo: in the dark theme of [demo/landing-fixed.html](demo/landing-fixed.html), brand and spark are only 1.19:1 apart. The first version of the skill proposed that fix and did not catch it. It is left in the file as an example of a `weak-pair` finding.
- A session found that text was checked on the page background but not on cards. That check was added. On dark themes the brand color inside a card can be between 3:1 and 4.5:1, and the palette file shows the number for each row.

The edits made after that last run have not been run again.

Not tested: Tailwind projects, React or Vue component libraries, a project with an existing design system, a page with no action at all, any page that is not mine.

## Where it comes from

I am the author of [LaunchDesk](https://kioys.github.io/launchdesk/?ref=color-skill-readme), a paid pack of eight Claude Code skills for freelancers and small agencies who build client websites (US$49, one payment). This skill is not part of that pack. It is free, it works on its own, and it does not need anything from LaunchDesk.

## License

MIT. See [LICENSE](LICENSE).
