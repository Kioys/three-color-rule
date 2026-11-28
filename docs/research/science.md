# Evidence review: "one rare accent color for the primary action"

Date of review: 2026-11-28. Web sources only.

**Premise tested.** "On a web page, reserving one distinct accent color for the single primary action (and using it almost nowhere else) makes that action more noticeable and more likely to be taken; using the accent in many places destroys the effect. A page should use a neutral base, one brand color and one rare accent."

**How to read the source labels**

- **OPENED**: I read the primary text (full text or the publisher's abstract page) in this session.
- **ABSTRACT**: I saw only the abstract or an index record of the primary source.
- **SECONDARY**: I could not open the source; the description comes from other papers, reviews or search snippets, or from general knowledge of the literature. Numbers under this label need checking before they are quoted anywhere.
- **Setting**: LAB-SIMPLE (abstract displays of shapes or word lists), LAB-WEB (screenshots or mock pages, ratings or eye tracking), FIELD (real sites, real conversions).

Ratings refer to the premise as a whole unless a part is named: strong / moderate / weak / contradicts / not applicable.

---

## Short answer

- **Well supported (lab):** an item that is the only one of its color among homogeneous neighbours is found quickly and tends to draw attention; the advantage shrinks as more items share that color and as the rest of the display becomes more varied.
- **Not supported (field):** that this makes the action "more likely to be taken". The one large meta-analysis of real e-commerce experiments found color changes had about zero average effect on revenue.
- **Folklore:** the 60-30-10 proportions, "complementary accent is harmonious", "von Restorff proves buttons get clicked", and any "best button color".
- **Hard constraint:** hue alone is not a legitimate distinguishing cue under WCAG 1.4.1, and about 1 in 12 men of European descent has red-green color deficiency.

---

## 1. Isolation (von Restorff) effect

| Source | Status / setting | What was measured | Key result | Rating |
|---|---|---|---|---|
| von Restorff, H. (1933). "Über die Wirkung von Bereichsbildungen im Spurenfeld." *Psychologische Forschung* 18, 299-342. DOI 10.1007/BF02409636 | SECONDARY (German original not opened; described via Hunt 1995). LAB-SIMPLE | Recall of items in lists where one item differed from the rest | The item that differs from an otherwise homogeneous list is recalled better | **Not applicable** to clicks: the dependent variable is memory, not attention or choice |
| Hunt, R. R. (1995). "The subtlety of distinctiveness: What von Restorff really did." *Psychonomic Bulletin & Review* 2(1), 105-112. DOI 10.3758/BF03214414 | ABSTRACT (publisher page blocked; abstract read via index record). Review | Re-reading of von Restorff's experiments | Von Restorff "presented evidence that perceptual salience is not necessary for the isolation effect"; distinctiveness is not the same thing as salience | **Contradicts** the designer reading: the standard citation does not show that the isolate grabs attention |

**Assessment.** Designers cite the von Restorff effect as "the thing that looks different gets noticed and clicked". The research shows that an item that differs from its context is **remembered** better, and Hunt's review says attention capture by salience is not even required for that. Using it to justify a button color is a category error. The right literature for "noticed" is visual search (section 2), and for "clicked" it is field experiments (section 3).

**Misquote flag.** "Von Restorff effect = the different-looking element gets more clicks" is unsupported by the cited work.

---

## 2. Visual search, pop-out and singleton capture

| Source | Status / setting | What was measured | Key result | Rating |
|---|---|---|---|---|
| Treisman, A. & Gelade, G. (1980). "A feature-integration theory of attention." *Cognitive Psychology* 12, 97-136. DOI 10.1016/0010-0285(80)90005-5 | SECONDARY. LAB-SIMPLE | Reaction time (RT) to find a target vs number of items | A target defined by one unique feature such as color is found with RT nearly independent of the number of items; targets defined by a conjunction of features give RT that rises with set size | **Moderate** for "unique color is found fast"; says nothing about choice |
| Wolfe, J. M. (1998). "What can 1 million trials tell us about visual search?" *Psychological Science* 9, 33-39. DOI 10.1111/1467-9280.00006 | SECONDARY (snippets). LAB-SIMPLE | Search slopes across about 2,500 sessions | Slopes form a continuum, with no clean split between "parallel" and "serial"; simple color feature searches are near 0 ms/item, harder searches roughly 20-30 ms/item target-present | **Moderate**: pop-out is a matter of degree, not a switch |
| Wolfe, J. M. & Horowitz, T. S. (2017). "Five factors that guide attention in visual search." *Nature Human Behaviour* 1, 0058. DOI 10.1038/s41562-017-0058 | ABSTRACT/snippets. Review | - | Color is an undoubted guiding attribute, but attention is guided by five factors: bottom-up salience, top-down feature guidance, scene structure, search history, value | **Moderate**, with a limit: salience is one of five drivers, and users' goals and learned page layout are the others |
| Duncan, J. & Humphreys, G. W. (1989). "Visual search and stimulus similarity." *Psychological Review* 96, 433-458. DOI 10.1037/0033-295X.96.3.433 | ABSTRACT (MRC CBU record). LAB-SIMPLE | Search efficiency as similarity is varied | Difficulty increases with target-nontarget similarity and with **decreasing similarity among nontargets**; a continuum of efficiency | **Strong** for "a varied, colorful surround weakens the accent" and for "accent must be clearly unlike brand color" |
| Carter, R. C. (1982). "Visual search with color." *J. Exp. Psychol.: Human Perception and Performance* 8(1), 127-136. DOI 10.1037/0096-1523.8.1.127 | SECONDARY (index abstract). LAB-SIMPLE | Search time vs number of items sharing the target's color | Search time rose strongly and close to linearly as the number of items in the target's color went from one to all items; items in other colors slowed search only if their color was similar to the target's | **Strong** for "each extra accented item costs you": the closest lab analogue to the "rare accent" rule |
| Theeuwes, J. (1992). "Perceptual selectivity for color and form." *Perception & Psychophysics* 51(6), 599-606. DOI 10.3758/BF03211656 | SECONDARY (PDF blocked). LAB-SIMPLE | RT to a shape target with or without an irrelevant uniquely colored item | An irrelevant color singleton slows responses (a cost of tens of milliseconds; exact value not verified here); the effect depends on how discriminable the colors are | **Moderate** for capture; **also a warning**: a salient accent on something that is not the user's goal distracts |
| Bacon, W. F. & Egeth, H. E. (1994). "Overriding stimulus-driven attentional capture." *Perception & Psychophysics* 55, 485-496. DOI 10.3758/BF03205306 | ABSTRACT/snippets. LAB-SIMPLE | Same paradigm, with heterogeneous displays | When people search for a specific known feature in a heterogeneous display, the cost of the salient singleton disappears | **Contradicts** automatic capture: goal-directed users can ignore the accent. Theeuwes (2004, *Psychon. Bull. Rev.* 11, 65-70) disputes this; the debate is unresolved |
| Nothdurft, H.-C. (1993). "The role of features in preattentive vision." *Vision Research* 33, 1937-1958. DOI 10.1016/0042-6989(93)90020-W | ABSTRACT. LAB-SIMPLE | Pop-out vs local feature contrast | What matters is local feature **contrast** relative to variation elsewhere in the pattern, not the feature value itself | **Strong** for "no best color; contrast with surroundings" |
| Itti, L., Koch, C. & Niebur, E. (1998). "A model of saliency-based visual attention for rapid scene analysis." *IEEE TPAMI* 20(11), 1254-1259. DOI 10.1109/34.730558; Itti & Koch (2001), *Nat. Rev. Neurosci.* 2, 194-203 | SECONDARY. Computational model | Predicted fixation order from centre-surround contrast in color, intensity, orientation | Salience is computed from local contrast in several channels (intensity as well as color opponency); maps with many similar peaks are suppressed in the model's normalisation | **Moderate**: mechanism matches "few peaks win", but it is a model |
| Shen, C. & Zhao, Q. (2014). "Webpage saliency." ECCV 2014. (cites Still & Masciocchi 2010 as the only earlier web study) | SECONDARY (snippet). LAB-WEB | Eye fixations on web page screenshots | Bottom-up saliency models predict web fixations only partly; text, faces and position (top-left bias) matter strongly | **Weak**: on real pages, layout and content compete with color |

**What the lab evidence says, with numbers where I have them**

- One unique color among homogeneous items: search slope near 0 ms per item.
- As the count of items sharing the "unique" color rises, search time rises roughly linearly (Carter 1982). No published threshold such as "at most N accents" exists.
- Heterogeneous surroundings reduce efficiency even when the target is unique (Duncan & Humphreys 1989).
- Capture is not unconditional. Task set can override it (Bacon & Egeth 1994).

**Caveat on transfer.** All of this is on sparse displays of shapes with a detection task. A web page has text, images, learned conventions and a user with a goal. Transfer to pages is plausible but only partly demonstrated, and none of it measures taking an action.

---

## 3. Call-to-action color A/B tests

| Source | Status / setting | What was measured | Key result | Rating |
|---|---|---|---|---|
| Porter, J. / Performable (2011), republished on the HubSpot blog as "The Button Color A/B Test: Red Beats Green." Original URL https://blog.hubspot.com/blog/tabid/6307/bid/20566/the-button-color-a-b-test-red-beats-green.aspx (now redirects to an unrelated article; archive not reachable) | SECONDARY. FIELD, single site | Clicks on the button, about 2,000 page visits in total | Red button got 21% more clicks than green on a page whose scheme was largely green | **Weak**: one site, small sample, click-through not revenue, no replication, hue confounded with contrast against a green page. Even its secondary accounts disagree (one write-up reports the direction reversed) |
| Browne, W. & Swarbrick Jones, M. (2017). "What works in e-commerce - a meta-analysis of 6700 online experiments." Qubit Digital Ltd, white paper (methodology assured by PwC; not peer reviewed; vendor has an interest). https://www.gwern.net/doc/economics/advertising/2017-browne.pdf | **OPENED** (PDF text). FIELD, many sites | Uplift in revenue per visitor; about 2,600 experiments categorised into 29 treatment types | "colour": **+0.0%** mean uplift with very little variance; "buttons": -0.2%; "calls to action" (wording): -0.3%. Versus scarcity +2.9%, social proof +2.3%, urgency +1.5%. 90% of all experiments moved revenue by less than 1.2% either way. Authors: the probability that simple UI changes have a meaningful revenue impact "is very low" | **Contradicts** "more likely to be taken" as a general, monetisable claim. Limit: the category mixes all color changes and does not isolate "unique accent vs diluted accent" |
| Kohavi, R. et al. (2013). "Online controlled experiments at large scale." KDD 2013; Bing blog "Large Scale Experimentation at Bing" (2013) | SECONDARY (snippets). FIELD | Many metrics at Bing | Fewer than one third of ideas tested improve the metric they target | **Not applicable** directly; sets the prior that most design beliefs fail when tested |
| Google "41 (or 40) shades of blue" link color test, 2009 | SECONDARY, press accounts only. FIELD | Click-through on links | Often quoted as worth "$200M"; no method, effect size or paper is public. It concerns link hue at extreme scale, not an accent strategy | **Not applicable**; unverifiable anecdote |
| CXL, "Which CTA button color converts the best?" https://cxl.com/blog/which-color-converts-the-best/ and EyeQuant blog posts on button color | SECONDARY (CXL returned 403). Practitioner opinion | - | Practitioner consensus: no universally best color; published "red beats green" cases are confounded; contrast with the surroundings and visual hierarchy are the plausible drivers. EyeQuant argues luminance contrast matters more than hue | **Weak** as evidence (opinion), but consistent with section 2 |

**Assessment**

- I found **no peer-reviewed field experiment** that tests "one unique accent on the primary action" against "the same accent used in several places" with conversions as the outcome.
- The famous 21% result is a click-rate result from one page with about 2,000 visits. It is commonly misquoted as "red converts 21% better".
- The best large-sample field evidence available says color changes average out to nothing in revenue.
- "The best button color" is a myth by both the practitioner consensus and by the lab finding that salience comes from local contrast (Nothdurft 1993).

---

## 4. Number of colors, colorfulness, complexity and first impressions

| Source | Status / setting | What was measured | Key result | Rating |
|---|---|---|---|---|
| Lindgaard, G., Fernandes, G., Dudek, C. & Brown, J. (2006). "Attention web designers: You have 50 milliseconds to make a good first impression!" *Behaviour & Information Technology* 25(2), 115-126. DOI 10.1080/01449290500330448 | ABSTRACT/snippets. LAB-WEB | Visual appeal ratings of homepages shown for 500 ms and 50 ms | Appeal ratings after 50 ms agree closely with ratings after longer exposure | **Not applicable** to accents. Shows fast, stable **appeal** judgments only. Often misquoted as "users decide to stay or leave in 50 ms"; no behaviour was measured |
| Tuch, A. N., Presslaber, E. E., Stöcklin, M., Opwis, K. & Bargas-Avila, J. A. (2012). "The role of visual complexity and prototypicality regarding first impression of websites." *Int. J. Human-Computer Studies* 70(11), 794-811. DOI 10.1016/j.ijhcs.2012.06.003 | ABSTRACT. LAB-WEB | Appeal ratings of 119 real site screenshots at 17-1000 ms | Low visual complexity and high prototypicality (looks like a typical site of its kind) give the highest appeal; complexity effect present at 17 ms | **Moderate** for "restrained page", **weak** for "three colors" specifically; prototypicality argues against unusual schemes |
| Reinecke, K., Yeh, T., Miratrix, L., Mardiko, R., Zhao, Y., Liu, J. & Gajos, K. Z. (2013). "Predicting users' first impressions of website aesthetics with a quantification of perceived visual complexity and colorfulness." CHI 2013, 2049-2058. DOI 10.1145/2470654.2481281. https://kgajos.seas.harvard.edu/papers/reinecke13aesthetics.pdf | **OPENED** (full text). LAB-WEB | 450 sites; 548 volunteers across three experiments (242 in the appeal experiment); 500 ms exposure; 9-point ratings | Model with complexity, colorfulness and demographics explains 48% of variance in appeal (adj. R² = .48). Appeal falls strongly with high complexity and slightly with very low complexity. Colorfulness "is not nearly as important" as complexity. One white page with a few bright buttons was rated more colorful than the model predicted but low in complexity | **Weak to moderate**: supports low complexity; colorfulness is a minor factor; nothing about the count of hues |
| Reinecke, K. & Gajos, K. Z. (2014). "Quantifying visual preferences around the world." CHI 2014, 11-20. DOI 10.1145/2556288.2557052 | ABSTRACT/snippets. LAB-WEB | About 2.4 million appeal ratings, almost 40,000 participants, 430 sites | Preferred levels of colorfulness and complexity differ by age, gender, education and country; higher education goes with a preference for less colorful sites | **Contradicts** any universal claim: the "right" amount of color is audience-dependent |
| Moshagen, M. & Thielsch, M. T. (2010). "Facets of visual aesthetics." *Int. J. Human-Computer Studies* 68(10), 689-709. DOI 10.1016/j.ijhcs.2010.05.006 | ABSTRACT. Scale development, seven studies | Structure of perceived website aesthetics (VisAWI) | Four facets: simplicity, diversity, colorfulness, craftsmanship. Simplicity and diversity are separate positive facets | **Weak**: simplicity matters, but so does diversity; a minimal palette is not automatically better |
| Cyr, D., Head, M. & Larios, H. (2010). "Colour appeal in website design within and across cultures: A multi-method evaluation." *Int. J. Human-Computer Studies* 68(1-2), 1-21. DOI 10.1016/j.ijhcs.2009.08.005 | ABSTRACT. LAB-WEB (survey, eye tracking, interviews; blue, yellow, grey schemes; three cultures) | Color appeal, trust, satisfaction, e-loyalty | Color appeal significantly predicts trust and satisfaction, with differences between cultures | **Weak**: whole-scheme appeal matters and is culture-dependent; nothing on accents |

**Assessment.** The first-impression literature supports "keep visual complexity low and look like a normal site". It does **not** establish that three colors is the right number, and Reinecke 2013 explicitly finds colorfulness a minor factor next to complexity. All outcomes are ratings after brief exposure, not usability or conversion.

---

## 5. The 60-30-10 rule

- **Origin.** A rule of thumb from interior decorating and menswear (walls / upholstery / accessories; suit / shirt / tie). No original author, date or study could be identified; the sources found are lifestyle magazines that describe it as a decorating tradition "used for decades" and as a guideline meant to be broken.
- **Evidence for the proportions.** None found. No peer-reviewed study tests 60/30/10 against other splits, in rooms or interfaces.
- **Rating: not applicable / unsupported.** The specific numbers are folklore. The only defensible reading is qualitative: one dominant area color, a smaller second color, and a small amount of a third, which loosely matches section 2 (a rare color is easier to find) but gets no support for any percentage.

---

## 6. Color harmony and preference for combinations

| Source | Status / setting | What was measured | Key result | Rating |
|---|---|---|---|---|
| Schloss, K. B. & Palmer, S. E. (2011). "Aesthetic response to color combinations: preference, harmony, and similarity." *Attention, Perception, & Psychophysics* 73, 551-571. DOI 10.3758/s13414-010-0027-0. https://pmc.ncbi.nlm.nih.gov/articles/PMC3037488 | **OPENED** (first 100,000 characters of full text). LAB-SIMPLE (colored square on colored ground) | 48 participants, 32 colors, 992 figure-ground pairs; ratings of pair preference, harmony, similarity, and preference for the figure color | Pair preference and harmony both **increase with hue similarity**. Preference and harmony correlate r = +.79. Complementary hues showed no reliable gain in preference or harmony. Preference for the **figure** color rises with hue contrast against the ground, and figures are preferred on grounds of contrasting lightness | **Contradicts** "complementary accent is harmonious"; **moderate** for "a contrasting accent makes the figure stand out and be liked as a figure" |
| Ou, L.-C. & Luo, M. R. (2006). "A colour harmony model for two-colour combinations." *Color Research & Application* 31(3), 191-204. DOI 10.1002/col.20208 | ABSTRACT. LAB-SIMPLE | 1,431 color pairs from 54 colors, 10-point harmony scale | A quantitative model with four harmony factors was derived and predicted an independent data set. Specific principles (commonly summarised as equal hue and chroma, lightness difference, high lightness) not verified here: SECONDARY | **Weak / contradicts** "complementary" as a harmony principle |

**Assessment.** A complementary or far-hue accent is justified by **distinctiveness** (section 2) and by figural preference, not by harmony. Calling it "harmonious" is wrong on the best data. The two goals trade off: the most harmonious pairs are similar in hue, which is exactly what makes a poor accent.

---

## 7. Banner blindness and backfire of salient elements

| Source | Status / setting | What was measured | Key result | Rating |
|---|---|---|---|---|
| Benway, J. P. & Lane, D. M. (1998). "Banner blindness: Web searchers often miss 'obvious' links." *Internetworking* 1.3 | SECONDARY (snippets). LAB-WEB | Finding information on mock pages where the answer was in a large, colorful banner-like link | Users frequently missed the distinctive banner-style links, more so when placed high and apart from other links; plain links were found | **Contradicts**: big, colorful and separate can make a target **less** likely to be used |
| Burke, M., Hornof, A., Nilsen, E. & Gorman, N. (2005). "High-cost banner blindness: Ads increase perceived workload, hinder visual search, and are forgotten." *ACM TOCHI* 12(4), 423-445. DOI 10.1145/1121112.1121116 | ABSTRACT. LAB-WEB with eye tracking | Search speed, fixations, recall | People rarely look directly at banners; banners still slow search; recall is low | **Contradicts** unlimited salience; salience without relevance is a cost |
| Pernice, K. (2018). "Banner Blindness Revisited: Users Dodge Ads on Mobile and Desktop." Nielsen Norman Group. https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/ | **OPENED**. Eye tracking on real sites, qualitative (one cited study with 26 participants); not peer reviewed | Fixations | Content styled like a promotion (a small colored rectangular box with text), or placed where ads live, is skipped. One user's right rail got 1 of 132 fixations (0.8%). "Hot potato": once an area is judged an ad it is avoided across pages | **Contradicts** at the limit; gives concrete conditions for backfire |
| Hervet, G., Guérard, K., Tremblay, S. & Chtourou, M. S. (2011). "Is banner blindness genuine? Eye tracking internet text advertising." *Applied Cognitive Psychology* 25(5), 708-716. DOI 10.1002/acp.1742 | ABSTRACT only; result figures not verified | Fixations on text ads | Banner blindness is not total: ads do receive some fixations | **Weak**: moderates the strong form of banner blindness |

**Assessment.** High salience is not monotonically good. An accent block that reads as an advertisement (colored box, right rail or top strip, visually detached from the content flow) can be ignored. This is the best-evidenced backfire mode. Theeuwes (1992) adds a second: a salient accent on something irrelevant slows the user's actual task.

---

## 8. Accessibility constraints

| Source | Status | Fact | Implication for a brand-plus-accent design |
|---|---|---|---|
| Birch, J. (2012). "Worldwide prevalence of red-green color deficiency." *J. Opt. Soc. Am. A* 29(3), 313-320. DOI 10.1364/JOSAA.29.000313 | ABSTRACT (PubMed) | About 8% of men and 0.4% of women of European Caucasian descent; 4-6.5% of men of Chinese and Japanese ethnicity | Roughly 1 visitor in 25 overall may not see a red/green or similar hue distinction. Do not quote "8% of people"; it is 8% of men in one population |
| W3C, WCAG 2.2 Understanding SC 1.4.1 Use of Color (Level A). https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html | **OPENED** | Color must not be the only visual means of conveying information, indicating an action, prompting a response or distinguishing a visual element. Colors that differ in hue **and** have a contrast ratio of at least 3:1 with each other count as an additional (lightness) distinction | If "this is the primary action" is signalled only by accent hue versus brand hue, the design leans on color alone. Give the accent a lightness difference of at least 3:1 from the brand color, or add a non-color cue (filled vs outline, size, position, icon, label) |
| W3C, WCAG 2.2 Understanding SC 1.4.3 Contrast (Minimum) (Level AA). https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html | **OPENED** | Text 4.5:1 against its background; large text (18 pt, or 14 pt bold) 3:1. The ratio is luminance-based so that hue is not a key factor; for color-deficient readers hue and saturation have minimal or no effect on legibility | The accent must carry a label at 4.5:1. This rules out many vivid mid-lightness accents with white text (typical yellows, oranges, light greens) unless the label is dark |
| W3C, WCAG 2.2 Understanding SC 1.4.11 Non-text Contrast (Level AA). https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html | **OPENED** | Visual information required to identify user interface components and states needs 3:1 against adjacent colors. A button identified by its text need not have a contrasting boundary. The criterion does not compare one component with another | If the fill is what identifies the button, the accent fill needs 3:1 against the page background. 1.4.11 does not require accent vs brand contrast; that pressure comes from 1.4.1 |

**Assessment.** Accessibility rules and perception research agree: **luminance contrast** is the robust channel; hue is the fragile one. A design whose accent differs from the brand color mainly in hue (for example a red accent with a green brand at similar lightness) fails the people most likely to miss it and is weak under 1.4.1.

---

## (a) Verdict

**Supported, in the lab on simple displays.** A color that is unique in a display and clearly unlike its neighbours is found fast and tends to draw attention (Treisman & Gelade 1980; Wolfe 1998; Nothdurft 1993). The advantage declines as more items share the color (Carter 1982) and as the surroundings become more varied (Duncan & Humphreys 1989). So "keep the accent rare and the base quiet" is a reasonable inference for **noticeability**. Low visual complexity also improves first-impression appeal ratings on real site screenshots (Tuch 2012; Reinecke 2013).

**Partly supported, with limits.** Capture by a salient color is not automatic: users with a specific goal can ignore it (Bacon & Egeth 1994), and elements that look like promotions are actively skipped (Benway & Lane 1998; NN/g 2018). On real pages, position, text and convention compete with color (Shen & Zhao 2014).

**Not supported.** "More likely to be taken." No peer-reviewed field experiment on the accent-rarity strategy was found, the famous button-color test is a single small click-through result, and the largest field data set puts the mean revenue effect of color changes at +0.0% (Browne & Swarbrick Jones 2017).

**Designer folklore.** The von Restorff effect as proof of clicks (it is a memory effect, and Hunt 1995 says salience is not even necessary); a best button color; the 60-30-10 percentages; "complementary colors are harmonious" (Schloss & Palmer 2011 found the reverse for harmony); "three colors" as an optimum number; "users decide in 50 ms" as a claim about behaviour.

**Net.** The premise is a sound heuristic for visual hierarchy and findability, derived by analogy from laboratory attention research. It is not an evidence-based conversion technique, and its numeric trimmings have no empirical basis.

---

## (b) Design rules the evidence does support

| # | Checkable rule | Source | Strength |
|---|---|---|---|
| 1 | Within one viewport, count the elements that use the accent color. Fewer is better; each added accented item slows finding the target. There is no evidence for a specific maximum | Carter 1982; Treisman & Gelade 1980 | Moderate (LAB-SIMPLE, by analogy) |
| 2 | Keep non-accent elements similar to each other in color. A varied surround weakens any accent | Duncan & Humphreys 1989; Nothdurft 1993 | Moderate (LAB-SIMPLE) |
| 3 | The accent must be clearly dissimilar from the brand color and the base, not a near neighbour. Similar colors behave like the same color in search | Duncan & Humphreys 1989; Carter 1982 | Moderate (LAB-SIMPLE) |
| 4 | Make the accent differ from the brand color in **lightness**, not only hue: contrast ratio of at least 3:1 between them, or add a non-color cue such as fill vs outline, size or position | WCAG 1.4.1 (Understanding text); Birch 2012 | Strong (normative plus prevalence data) |
| 5 | Accent fill at least 3:1 against the adjacent page background when the fill is what identifies the control | WCAG 1.4.11 | Strong (normative) |
| 6 | Label text on the accent at least 4.5:1 (3:1 for large text) | WCAG 1.4.3 | Strong (normative) |
| 7 | Choose the accent by contrast with its actual surroundings, not by hue name. Do not claim any hue converts better | Nothdurft 1993; Performable test confound; Browne & Swarbrick Jones 2017 | Moderate |
| 8 | Do not put the accent on things that are not the user's likely goal (decorations, badges, secondary links). An irrelevant salient item costs time | Theeuwes 1992; Burke et al. 2005 | Moderate (LAB) |
| 9 | Keep the primary action in the content flow and looking like a control. Avoid a detached colored box, top strip or right rail that reads as an advertisement | Benway & Lane 1998; Pernice / NN/g 2018 | Moderate (LAB-WEB, qualitative eye tracking) |
| 10 | Prefer low visual complexity and a conventional layout for first-impression appeal; treat color count as secondary to complexity | Tuch et al. 2012; Reinecke et al. 2013 | Moderate (LAB-WEB, ratings only) |
| 11 | For harmony, base and brand colors may be close in hue; accept that the accent trades harmony for distinctiveness | Schloss & Palmer 2011 | Moderate (LAB-SIMPLE) |
| 12 | Treat any expected effect on conversions as a hypothesis to A/B test on the specific site, with revenue or completed actions as the metric and an adequate sample | Browne & Swarbrick Jones 2017; Kohavi et al. 2013 | Strong as a caution |

---

## (c) Claims the product must NOT make

1. "Increases conversions / clicks / sales" or any percentage uplift. No supporting field evidence; the best field data show about zero average effect of color changes.
2. "Scientifically proven" or "backed by the von Restorff effect" for clicks or attention. That effect is about memory.
3. "Red (or orange, green, any hue) is the best button color", or "red beats green by 21%" as a general fact.
4. "60-30-10 is the optimal / proven ratio", or any specific percentage of accent area. No study exists.
5. "Three colors is the ideal number." The evidence concerns complexity, not a count of hues, and preferences vary by audience (Reinecke & Gajos 2014).
6. "Complementary accents are the most harmonious / most pleasing." Contradicted for harmony; supported only for standing out.
7. "Users decide in 50 ms whether to stay." Lindgaard et al. measured appeal ratings, not behaviour.
8. "The accent guarantees users will notice the action." Capture can be overridden by task set and by ad-like appearance.
9. "Accessible" or "WCAG compliant" on the basis of palette choice alone. Compliance depends on measured contrast ratios and on a non-color cue.
10. "Works for everyone / universal." Appeal of colorfulness varies with age, education, gender and country; about 8% of men of European descent have red-green deficiency.
11. A threshold such as "use the accent at most N times". The lab relation is gradual; no threshold has been published.

---

## Sources not opened, and gaps

- Publisher pages for Hunt 1995, Theeuwes 1992 and Bacon & Egeth 1994 (Springer) redirected to a login; abstracts or secondary descriptions were used. The exact size of Theeuwes's interference effect was not verified.
- The original Performable / HubSpot post now redirects to a different article and the archive copy was not reachable; the 21% and "about 2,000 visits" figures come from secondary write-ups, which are not fully consistent with each other.
- CXL's article returned HTTP 403.
- von Restorff 1933, Treisman & Gelade 1980, Itti & Koch 1998/2001 and Ou & Luo 2006 details are from secondary descriptions.
- Hervet et al. 2011 fixation percentages and Lindgaard et al. 2006 correlation coefficients were not verified and are deliberately not quoted.
- Not found at all: a peer-reviewed experiment, on real pages with behavioural outcomes, comparing a unique accent on the primary action with the same accent used in several places. This is the central gap.
