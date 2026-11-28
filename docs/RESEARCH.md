# What the evidence says

This file is the basis for the skill's rules and palettes. It was written to find out where the idea is weak, not to defend it. Review date: 2026-11-28.

The three full reports are in [research/](research/):

- [research/science.md](research/science.md): the research on accent colors, attention and conversion.
- [research/other-skills.md](research/other-skills.md): what 15 other free skills already do, from reading their source.
- [research/styles.md](research/styles.md): color and meaning, named styles, dark themes, accessibility.

Each report labels its sources: read in full, abstract only, or secondary. Many papers were behind paywalls, so several entries rest on abstracts. Numbers that could not be checked were left out.

## 1. The short version

| Claim | Verdict |
|---|---|
| A color that is unique on the screen is found faster | Supported, in the lab, on simple displays of shapes |
| Each extra item in that color makes the target slower to find | Supported, in the lab (Carter 1982). No study gives a maximum number |
| A rare accent on the main button makes more people click or buy | **Not supported.** No field experiment tests it |
| Some button color converts best | Folklore |
| The 60-30-10 rule | Folklore. No study behind the numbers |
| Three is the right number of colors | Not supported. Research is about visual complexity, not a count of hues |
| Complementary colors are the most harmonious | Contradicted (Schloss & Palmer 2011) |
| Hue alone is enough to tell brand from accent | No. WCAG 1.4.1 says color must not be the only cue |

So the three-color rule is a reasonable way to make the main action easy to find. It is not a proven way to sell more, and this project does not say it is.

## 2. What supports the rule

All of this is laboratory work on sparse displays. It measures finding things, not choosing them.

- **A unique color is found fast.** Treisman & Gelade 1980; Wolfe 1998.
- **More items in the target's color cost time.** Carter 1982 found search time rising close to linearly as more items shared the target's color. This is the nearest thing to evidence for "keep the spark rare".
- **A varied surround weakens the effect, and similar colors act like one color.** Duncan & Humphreys 1989. This supports a quiet base and a spark clearly unlike the brand.
- **Salience comes from contrast with the surroundings, not from the color itself.** Nothdurft 1993. There is no best color.
- **Low visual complexity predicts first-impression appeal on real screenshots.** Tuch et al. 2012; Reinecke et al. 2013 (complexity, colorfulness and demographics explain 48% of the variance; colorfulness is a minor factor).

## 3. What goes against it

- **The von Restorff effect is about memory, not clicks.** Hunt 1995 notes that salience is not even necessary for it. Citing it for button colors is a category error.
- **Color changes average zero in the best field data.** A meta-analysis of about 2,600 categorised e-commerce experiments put color changes at +0.0% mean revenue uplift and button changes at -0.2% (Browne & Swarbrick Jones 2017, a vendor white paper, not peer reviewed). It does not isolate "rare accent" from other color changes.
- **The famous "red beats green by 21%" test** was one page, about 2,000 visits, clicks only, on a page that was mostly green.
- **Attention capture is not automatic.** People with a goal can ignore a salient item (Bacon & Egeth 1994).
- **Things that look like ads get skipped.** Benway & Lane 1998; Burke et al. 2005; Nielsen Norman Group 2018. A colored box set apart from the content can make the action less likely to be used.
- **Preferences differ.** Liked levels of color and complexity vary by age, education, gender and country (Reinecke & Gajos 2014).
- **The central gap:** we found no peer-reviewed experiment on real pages comparing one unique accent with the same accent used in several places.

## 4. What changed in the skill because of this

| Change | Reason |
|---|---|
| Brand and spark must differ 3:1 in lightness. Every palette is checked | WCAG 1.4.1; red-green deficiency in about 8% of men and 0.4% of women of European descent (Birch 2012) |
| Every palette is checked under simulated protanopia, deuteranopia and tritanopia | Same. Simulation: Machado, Oliveira & Fernandes 2009. The pass limit is ours |
| The primary action is also the only filled button on its screen | A second cue besides color (WCAG 1.4.1) |
| The primary action stays in the content flow and looks like a control | Banner blindness |
| "One spark fill and two marks per screen" is described as a convention | Carter 1982 shows a gradual cost. No threshold exists |
| No claim about conversion anywhere | Section 3 |
| The spark is chosen by contrast with its surroundings, not by hue name | Nothdurft 1993 |
| Group descriptions say how strong their basis is | Section 6 |

Numbers that are ours and not from a study: the 90 degrees of hue between brand and spark, the "one plus two" budget, the 0.12 limit in the color-blindness check, and three as the number of roles.

## 5. Other skills: what is not new here

We read the source of 15 free skills. The full comparison is in [research/other-skills.md](research/other-skills.md).

**Not new:**

- "One colored action per view" is in `better-colors` (jakubkrehel/skills), `taste-skill` (Leonxlnx) and `ui-ux-pro-max` (nextlevelbuilder), among others.
- Validated palettes: `ui-ux-pro-max` ships 194, checked in CI. `taste-skill` ships 64, tagged by trade.
- Audit with file and line, and refusing to report contrast that was not measured: `better-colors`, `impeccable`.
- A dependency-free contrast script: `hue`, and Python equivalents elsewhere.

**Not found in any of them:**

- Brand and action color as two separate chromatic roles, with the action color barred from identity use. `taste-skill` and `better-colors` use a single accent that is also the brand color.
- A script check, on every shipped palette, that brand and action color stay distinguishable: lightness contrast, hue distance and simulated color blindness.
- The budget written as a count that can be checked.
- The one-action question as the condition for assigning the accent.

**What others do better:** measuring contrast on the rendered page, finding text and background pairs automatically, detecting repeated actions by machine, APCA, auto-fix of failing pairs, full token sets, color ramps, and everything outside color.

If you want a complete design skill, use one of those. This one is small on purpose.

## 6. Where the palette groups come from

| Basis | Groups | Strength |
|---|---|---|
| First-party values and standards | Published themes and design systems; Colorblind-safe sets; Standards and signals; Enhanced contrast; Dark by the guidelines | Strong for the values. Many were shifted in lightness to pass; each row says so |
| Published research, with limits | Clean product and Money and trust (blue is most preferred, Palmer & Schloss 2010; most trusted on websites with a very small effect, Alberts & van der Geest 2011); Nature and wellness (green alone lowered perceived efficacy, Pancer et al. 2017); Fit in or stand out (Labrecque & Milne 2013) | Moderate |
| Real materials | Print and paper | Moderate. Paper colors are approximations |
| Convention only | Warm paper; Food; Playful; Luxury; Bold and acid; Care and community; Colored grounds; Design history | Weak. No study defines them |

Two statistics often quoted about color are not used here because they have no traceable basis: "color increases brand recognition by 80%" and "62 to 90% of a product assessment is based on color" (the second comes from a literature review with no data of its own, Singh 2006).

What the stricter checks removed: Dracula, Nord and Solarized Dark could not be included. Their dark grounds are too light for a readable brand and a spark 3:1 brighter than it, or their accents are too pale to act as a spark. On dark themes only yellow, lime, mint and cyan stay vivid at the lightness the rule needs. On dark themes the brand is guaranteed as text on the background; inside cards it can fall to about 4:1, and the palette file lists the number.

## 7. What this project must not claim

1. That it increases conversions, clicks or sales.
2. That it is "scientifically proven".
3. That any hue is the best button color.
4. That 60-30-10, three colors, or "one plus two" are optimal numbers.
5. That complementary accents are the most pleasing.
6. That a palette alone makes a page accessible. That depends on measured contrast on the real page and on cues besides color.
7. That it works the same for every audience.

## 8. Main sources

- Alberts, W. & van der Geest, T. (2011). Color matters: color as trustworthiness cue in web sites. *Technical Communication* 58(2).
- Bacon, W. F. & Egeth, H. E. (1994). Overriding stimulus-driven attentional capture. *Perception & Psychophysics* 55. doi:10.3758/BF03205306
- Benway, J. P. & Lane, D. M. (1998). Banner blindness. *Internetworking* 1.3.
- Birch, J. (2012). Worldwide prevalence of red-green color deficiency. *JOSA A* 29(3). doi:10.1364/JOSAA.29.000313
- Bottomley, P. A. & Doyle, J. R. (2006). The interactive effects of colors and products on perceptions of brand logo appropriateness. *Marketing Theory* 6(1).
- Browne, W. & Swarbrick Jones, M. (2017). What works in e-commerce: a meta-analysis of 6700 online experiments. Qubit Digital.
- Burke, M. et al. (2005). High-cost banner blindness. *ACM TOCHI* 12(4). doi:10.1145/1121112.1121116
- Carter, R. C. (1982). Visual search with color. *J. Exp. Psychol.: HPP* 8(1). doi:10.1037/0096-1523.8.1.127
- Duncan, J. & Humphreys, G. W. (1989). Visual search and stimulus similarity. *Psychological Review* 96. doi:10.1037/0033-295X.96.3.433
- Hunt, R. R. (1995). The subtlety of distinctiveness: what von Restorff really did. *Psychonomic Bulletin & Review* 2(1). doi:10.3758/BF03214414
- Labrecque, L. I. & Milne, G. R. (2013). To be or not to be different: exploration of norms and benefits of color differentiation in the marketplace. *Marketing Letters* 24.
- Machado, G. M., Oliveira, M. M. & Fernandes, L. A. F. (2009). A physiologically-based model for simulation of color vision deficiency. *IEEE TVCG* 15(6).
- Nothdurft, H.-C. (1993). The role of features in preattentive vision. *Vision Research* 33. doi:10.1016/0042-6989(93)90020-W
- Okabe, M. & Ito, K. Color Universal Design. https://jfly.uni-koeln.de/color/
- Palmer, S. E. & Schloss, K. B. (2010). An ecological valence theory of human color preference. *PNAS* 107(19).
- Pancer, E., McShane, L. & Noseworthy, T. J. (2017). Isolated environmental cues and product efficacy penalties. *J. Business Ethics* 143(1). doi:10.1007/s10551-015-2764-4
- Pernice, K. (2018). Banner blindness revisited. Nielsen Norman Group. https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/
- Reinecke, K. et al. (2013). Predicting users' first impressions of website aesthetics. CHI 2013. doi:10.1145/2470654.2481281
- Reinecke, K. & Gajos, K. Z. (2014). Quantifying visual preferences around the world. CHI 2014. doi:10.1145/2556288.2557052
- Schloss, K. B. & Palmer, S. E. (2011). Aesthetic response to color combinations. *Attention, Perception, & Psychophysics* 73. doi:10.3758/s13414-010-0027-0
- Tol, P. Colour schemes. https://sronpersonalpages.nl/~pault/
- Treisman, A. & Gelade, G. (1980). A feature-integration theory of attention. *Cognitive Psychology* 12. doi:10.1016/0010-0285(80)90005-5
- Tuch, A. N. et al. (2012). The role of visual complexity and prototypicality regarding first impression of websites. *IJHCS* 70(11). doi:10.1016/j.ijhcs.2012.06.003
- W3C. WCAG 2.2, Understanding SC 1.4.1, 1.4.3 and 1.4.11. https://www.w3.org/WAI/WCAG22/Understanding/
- Wolfe, J. M. (1998). What can 1 million trials tell us about visual search? *Psychological Science* 9. doi:10.1111/1467-9280.00006

The Machado matrices used in the script were written from the published model and were not re-checked against the paper for this review. Alberts & van der Geest, Bottomley & Doyle and Labrecque & Milne were read as abstracts or summaries only.
