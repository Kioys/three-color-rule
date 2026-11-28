# Post for r/claudeskills

Flair: **Skill Share**

Post it only in r/claudeskills. Do not paste the same text in another community.
The repo link below works only after the repo is public.

---

**Title**

three-color-rule: a free skill that keeps one color for the one button that matters

**Body**

I rebuilt my landing page with Claude Code and a few design skills. The result was clean and correct, and it still looked flat. What fixed it was not in any skill. I added a third color, an amber, and used it only on what I wanted people to notice.

Nobody types that into a prompt. You write "make me a landing page" and you get a background, a text color and one brand color on everything. So I turned the idea into a small skill.

What it does:

- Three colors, each with a job. Base for background and text. Brand for identity. Spark for the single action the visitor should take.
- It asks one question before it touches anything: what is the one action on this page? If you do not answer, it tells you what it assumed.
- It has limits you can check: one spark-filled element per screen, WCAG AA contrast computed only when the color values are known, no fourth color.
- Two modes. Create builds a new page with the colors as tokens in `:root`. Audit reads an existing page and lists, with file and line, where the spark is missing, where there is too much of it, and which colors have no job.
- If your project already has a palette, it gives roles to your colors. It does not replace them.
- If you have no colors, it picks from 100 ready palettes. You can ask for a mood, like "ash black with an acid touch". A script checks every one: text contrast, and that the brand color and the button color stay apart, also under simulated color blindness.

It comes with a small Node script with no dependencies that lists the colors a page really uses and computes contrast.

I also checked the research before writing this, and I will not oversell it. In lab studies a uniquely colored item is easier to find. Nothing shows it makes more people click, so the skill does not claim that. And "one color for one action" is not a new idea: taste-skill, better-colors and ui-ux-pro-max all say it. What I could not find elsewhere is brand and action color kept as two separate roles and checked against each other. The repo has the full review and the comparison.

Limits, so you know before you install: it only does color. It reads code and does not render the page, so "one per screen" is a counting convention, not a measurement. It cannot read Tailwind's default palette or a remote theme, and it says so when that happens. I tested it on my own landing page and on one demo page. That is all the testing it has.

Repo: https://github.com/Kioys/three-color-rule

Free, MIT license.

Disclosure: I wrote this skill. I also sell a paid pack of Claude Code skills, and the README links to it at the bottom. This skill is free and works on its own, with nothing from the pack.

If you run the audit on one of your pages and the result is wrong, tell me what it got wrong. That is the feedback I need.
