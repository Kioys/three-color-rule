# Ready palettes

100 palettes for the three-color rule. Each one is a base (background and ink), a brand and a spark.
Use them when the project has no colors yet. If the project has a palette, keep it and ignore this file.

How to use one:

1. Pick by purpose, not by taste: read the "Good for" column and choose the row that fits what the page is for.
2. Copy the row into the token block. `Surface`, `Muted` and `Line` are neutrals already mixed from the background and the ink. For a hover shade, make the brand or the spark a little darker on a light theme and a little lighter on a dark theme.
3. Tell the user which palette you picked, by name, and why. Offer one alternative from another group.
4. Change a value only if the user asks or their logo needs it. Then check the new pairs with the script.

## What every row guarantees

Checked by `tools/build-palettes.mjs` in the repo. A palette that fails any line is not written.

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

Each group states where it comes from and how strong that is. "Strong" means first-party values or a standard. "Moderate" means published research with limits. "Weak" means a convention with no study behind it. Where a row says a published value was shifted, the hue is the published one and the lightness was changed to pass the checks. The full review, with sources, is in `docs/RESEARCH.md` in the repo.

These palettes were checked for contrast and distinguishability. They were not tested with real visitors, and no palette here is claimed to sell more.

## Warm paper

Off-white paper and dark ink. Calm and readable. For pages where people read before they act.

**Basis (weak):** A print convention: off-white page, near-black ink, one spot color. No study defines it.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Paper and Ledger | Tools and services for freelancers and small studios | light | `#f6f3ec` | `#ebe8e1` | `#d3d0ca` | `#1b1a17` | `#6a6864` | `#1f5f4a` | `#ffffff` | `#e7a52e` | `#2a1c00` |
| 2 | Newsprint | Newsletters, blogs and independent media | light | `#f4f1ea` | `#e9e6e0` | `#d1cfc9` | `#1a1a1a` | `#686765` | `#1d3557` | `#ffffff` | `#f08a24` | `#2b1400` |
| 3 | Bookshop | Authors, book launches and small publishers | light | `#f7f0e3` | `#ede5d9` | `#d6cec2` | `#2b1d14` | `#70655a` | `#7a2338` | `#ffffff` | `#2bb3a3` | `#062925` |
| 4 | Letterpress | Writers, consultants and personal sites | light | `#efe9dd` | `#e5dfd3` | `#cec8bd` | `#201c18` | `#66625b` | `#2a3f8f` | `#ffffff` | `#f2b134` | `#2a1c00` |
| 5 | Sunday Magazine | Lifestyle writing, recipes and slow content | light | `#fbf7f0` | `#f0ece5` | `#d8d4cd` | `#221b16` | `#6c6660` | `#245230` | `#ffffff` | `#f06a9b` | `#2e0412` |

## Clean product

Cool whites and one confident hue. The safe choice for software, where blue and its neighbours signal trust.

**Basis (moderate):** Blue is the most preferred hue (Palmer & Schloss 2010) and was rated most trustworthy on websites, with a very small effect (Alberts & van der Geest 2011). It is also the most common corporate choice, so it does not stand out.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 6 | Clear Sky | B2B software and admin tools | light | `#f8fafc` | `#eceff2` | `#d3d6da` | `#0f172a` | `#636976` | `#1d4ed8` | `#ffffff` | `#f59e0b` | `#2a1700` |
| 7 | Signal | Developer tools and APIs with a light theme | light | `#ffffff` | `#f3f3f4` | `#d9dadc` | `#111827` | `#676b75` | `#4338ca` | `#ffffff` | `#a3e635` | `#1a2e05` |
| 8 | Dashboard | Analytics, reporting and internal apps | light | `#f5f7fa` | `#eaecf0` | `#d2d5da` | `#1a2233` | `#646a77` | `#02554e` | `#ffffff` | `#f97316` | `#2b0f00` |
| 9 | Cloud | AI products and productivity apps | light | `#f7f8fc` | `#ecedf2` | `#d3d4db` | `#171a2b` | `#686a76` | `#6d28d9` | `#ffffff` | `#fbbf24` | `#2a1c00` |
| 10 | Blueprint | Engineering, hardware and technical services | light | `#f3f6fb` | `#e7ebf1` | `#ced4dc` | `#0b1f3a` | `#5a687c` | `#0b4f8a` | `#ffffff` | `#ff8a3d` | `#2b1000` |

## Dark and technical

Near-black bases. On dark, the brand is a light tint and the spark can be very bright.

**Basis (strong for the guidance):** Platform guidance: dark gray instead of pure black, and lighter accents on dark (Material Design, Apple HIG). Controlled studies favour light backgrounds for small text (Piepenbrock et al. 2013).

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 11 | Ash and Acid | Developer products that want an edge: ash black, blue, acid green | dark | `#141516` | `#1f2020` | `#363737` | `#e8e8e6` | `#868786` | `#4f87db` | `#141516` | `#c6ff3d` | `#1a2600` |
| 12 | Terminal | Command-line tools and open source projects | dark | `#0d1117` | `#181c22` | `#30343a` | `#e6edf3` | `#82888e` | `#cb4f92` | `#0d1117` | `#50fb7b` | `#0d1117` |
| 13 | Midnight Oil | AI tools, note apps and night-time products | dark | `#101425` | `#1b1f2f` | `#323646` | `#e7e9f5` | `#848795` | `#8b6dd8` | `#101425` | `#ffdc96` | `#101425` |
| 14 | Graphite | Design tools, portfolios and agencies | dark | `#1a1b1e` | `#252528` | `#3c3c3f` | `#ececec` | `#8b8c8d` | `#0f91a3` | `#1a1b1e` | `#ffe772` | `#1a1b1e` |
| 15 | Deep Space | Infrastructure, security and data platforms | dark | `#0b0f1a` | `#161a25` | `#2d313d` | `#dfe6f5` | `#7d8390` | `#5379d2` | `#0b0f1a` | `#fed780` | `#0b0f1a` |

## Nature and wellness

Greens and soft earth tones. Green is the usual signal for health, growth and sustainability.

**Basis (moderate):** Green signals "eco". Warning: green used alone lowered perceived product efficacy in three experiments (Pancer et al. 2017).

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 16 | Moss and Berry | Organic products, gardens and farm shops | light | `#f4f1e8` | `#e9e7de` | `#d2d1c8` | `#20261f` | `#64675f` | `#28421e` | `#ffffff` | `#d65c9a` | `#2e0418` |
| 17 | Spa | Wellness, massage and yoga studios | light | `#f3f7f5` | `#e8edeb` | `#d1d6d4` | `#1c2a27` | `#616c69` | `#226965` | `#ffffff` | `#f4a261` | `#2b1400` |
| 18 | Meadow | Outdoor activities, hiking and eco projects | light | `#fafaf2` | `#eff0e7` | `#d7d9cf` | `#1f2a17` | `#656d5d` | `#15553b` | `#ffffff` | `#f97316` | `#1f2a17` |
| 19 | Seaside | Travel, rentals and coastal businesses | light | `#f2f7fa` | `#e7edf0` | `#ced6db` | `#14283a` | `#5b6a77` | `#1b6b93` | `#ffffff` | `#f2b84b` | `#2a1c00` |
| 20 | Lavender Field | Mental health, coaching and calm apps | light | `#f7f5fb` | `#eceaf1` | `#d5d3db` | `#231f33` | `#6b6877` | `#5b4b9a` | `#ffffff` | `#a6c933` | `#232b00` |

## Food and hospitality

Warm bases and appetite colors. Warm reds, browns and oranges are the convention for food.

**Basis (weak):** Trade convention. A color that fits the product type is rated as more appropriate (Bottomley & Doyle 2006). We found no study for "red stimulates appetite".

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 21 | Trattoria | Restaurants and family kitchens | light | `#fbf5ea` | `#f1eadf` | `#dad2c7` | `#2a1a12` | `#71645b` | `#92210f` | `#ffffff` | `#4caf5a` | `#06210b` |
| 22 | Coffee House | Cafes, roasters and bakeries with a quiet tone | light | `#f5efe6` | `#ebe5dc` | `#d5cec5` | `#2b1e16` | `#6c6159` | `#67391a` | `#ffffff` | `#1fa39a` | `#00201d` |
| 23 | Bakery | Bakeries, classes and homemade food | light | `#fdf6ec` | `#f3ebe2` | `#ddd4ca` | `#33241a` | `#74675d` | `#924804` | `#ffffff` | `#38bdf8` | `#33241a` |
| 24 | Juice Bar | Fresh food, smoothies and healthy takeaway | light | `#fffdf5` | `#f4f2ea` | `#dbdbd1` | `#1f2a12` | `#676e5b` | `#a13204` | `#ffffff` | `#22c55e` | `#052e16` |
| 25 | Sushi Bar | Modern restaurants, bars and delivery | light | `#f7f7f4` | `#ecece9` | `#d3d3d2` | `#16181d` | `#67686a` | `#1f2f56` | `#ffffff` | `#ff8c42` | `#2b1000` |

## Money and trust

Deep blues and greens with a gold or warm spark. For pages that must feel safe before they sell.

**Basis (moderate):** Same evidence as blue above. Black schemes were rated least trustworthy on finance, legal and medical sites (Alberts & van der Geest 2011), so these stay light.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 26 | Private Bank | Wealth, accounting and premium advisory | light | `#f7f6f2` | `#ebebe8` | `#d2d3d2` | `#111a2c` | `#646973` | `#14284b` | `#ffffff` | `#d4a017` | `#231800` |
| 27 | Ledger Green | Bookkeeping, tax and invoicing tools | light | `#f5f8f6` | `#eaedeb` | `#d0d6d3` | `#10231c` | `#5e6b66` | `#14532d` | `#ffffff` | `#f97316` | `#2b0f00` |
| 28 | Law Office | Legal services and formal consultancies | light | `#f6f4f1` | `#ebe9e6` | `#d3d1ce` | `#1c1917` | `#6a6865` | `#601421` | `#ffffff` | `#3a78e8` | `#000000` |
| 29 | Fintech | Payment apps, wallets and money products for consumers | light | `#f6f8ff` | `#eaedf5` | `#d1d3de` | `#0e1330` | `#666a7f` | `#3730a3` | `#ffffff` | `#34d399` | `#022c22` |
| 30 | Insurance | Insurance, pensions and comparison sites | light | `#f4f8fb` | `#e9edf1` | `#cfd6db` | `#0f2233` | `#5d6b77` | `#0e5a8a` | `#ffffff` | `#ffb703` | `#2b1e00` |

## Playful and creative

Saturated pairs on a soft base. For products that should feel fun, young or handmade.

**Basis (weak):** Convention. Color-emotion links are consistent across 30 nations, but were measured with color words, not shades (Jonauskaite et al. 2020).

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 31 | Crayon Box | Kids products, toys and family activities | light | `#fffaf0` | `#f4efe7` | `#dbd6d3` | `#1f1a3d` | `#6b667a` | `#5b21b6` | `#ffffff` | `#ffc233` | `#2b1e00` |
| 32 | Bubblegum | Beauty, nails and pop culture shops | light | `#fff5f9` | `#f5eaef` | `#dfd0d9` | `#3a1030` | `#7d5e74` | `#a21caf` | `#ffffff` | `#22d3ee` | `#062a30` |
| 33 | Toy Shop | Games, hobby shops and learning apps for children | light | `#f5fbff` | `#eaf0f5` | `#d0d9e0` | `#10243e` | `#5e6d80` | `#0369a1` | `#ffffff` | `#f5b400` | `#2b1e00` |
| 34 | Sticker | Illustrators, makers and craft shops | light | `#fffbeb` | `#f4f0e1` | `#dcd8ca` | `#27221a` | `#706c61` | `#00471c` | `#ffffff` | `#ec4899` | `#3b0a22` |
| 35 | Arcade Day | Events, communities and creator tools | light | `#f8f7ff` | `#edecf6` | `#d5d4e2` | `#1e1b4b` | `#686688` | `#3f2acc` | `#ffffff` | `#f97316` | `#2b0f00` |

## Luxury and fashion

Dark neutrals, cream and metal tones, with lots of empty space. The product photo is the hero.

**Basis (weak):** Convention built on materials (black, cream, metal). Black is linked to sophistication in brand research (Labrecque & Milne 2012, not re-read for this file).

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 36 | Black Tie | Watches, jewelry and premium goods | dark | `#121110` | `#1d1c1a` | `#353331` | `#ece7df` | `#888580` | `#50839d` | `#121110` | `#ffd88a` | `#121110` |
| 37 | Cream and Noir | Fashion labels and boutique hotels | light | `#f5f0e6` | `#eae5db` | `#d1cdc4` | `#15130f` | `#66635c` | `#3b2f5c` | `#ffffff` | `#c9971c` | `#231800` |
| 38 | Emerald Room | Cocktail bars, perfume and evening brands | dark | `#0e1512` | `#19201d` | `#313834` | `#e9efe9` | `#848b86` | `#b66589` | `#0e1512` | `#65f9b6` | `#0e1512` |
| 39 | Rosewood | Weddings, florists and interior design | light | `#f9f3f0` | `#efe8e5` | `#d8d0ce` | `#2a1719` | `#706262` | `#75233e` | `#ffffff` | `#2f9e8f` | `#001f1b` |
| 40 | Marble | Architecture, galleries and high-end real estate | light | `#f4f4f2` | `#e9e9e7` | `#d1d1d0` | `#18181b` | `#676768` | `#1e3a5f` | `#ffffff` | `#c79a2b` | `#231800` |

## Bold and acid

High contrast and neon sparks. Loud on purpose. For streetwear, music, games and launches.

**Basis (weak):** Trend descriptions only: neon as a small accent in tech and youth design. No study.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 41 | Hazard | Streetwear drops and limited releases | dark | `#111111` | `#1c1c1c` | `#353535` | `#f2f2f2` | `#868686` | `#8f79f1` | `#111111` | `#e6ff00` | `#232800` |
| 42 | Rave | Music, festivals and night events | dark | `#0c0a14` | `#171520` | `#302e3a` | `#efeaff` | `#878393` | `#d346b4` | `#0c0a14` | `#3dffb5` | `#00301e` |
| 43 | Skate Shop | Sports gear and youth brands on a light page | light | `#f2f2ee` | `#e7e7e3` | `#cececb` | `#111111` | `#666665` | `#2b2bd6` | `#ffffff` | `#ff7a00` | `#2b1000` |
| 44 | Cyber | Games, esports and crypto projects | dark | `#0a0f14` | `#151b20` | `#2c343a` | `#dff6ff` | `#79878e` | `#da3b91` | `#0a0f14` | `#75ecfe` | `#0a0f14` |
| 45 | Brutal | Brutalist portfolios and art projects: pure white, pure black | light | `#ffffff` | `#f2f2f2` | `#d6d6d6` | `#000000` | `#6b6b6b` | `#0000ee` | `#ffffff` | `#00d26a` | `#00260f` |

## Care and community

Friendly and clear. For clinics, schools, charities and local services.

**Basis (weak):** Convention, plus the blue and green evidence above.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 46 | Clinic | Doctors, dentists and health services | light | `#f5fafc` | `#eaeff2` | `#d0d8db` | `#10242e` | `#5e6d74` | `#05678f` | `#ffffff` | `#f6a609` | `#2a1a00` |
| 47 | Campus | Schools, courses and academies | light | `#f8f6f1` | `#edebe7` | `#d5d4d1` | `#1b1f2a` | `#66686e` | `#7a1f3d` | `#ffffff` | `#1fa37a` | `#00231a` |
| 48 | Charity | Nonprofits, fundraising and volunteer groups | light | `#fff9f2` | `#f4eee7` | `#dcd5ce` | `#24160f` | `#736861` | `#02554e` | `#ffffff` | `#f97316` | `#2b0f00` |
| 49 | Workshop | Trades, repairs and local services | light | `#f3f2ef` | `#e8e7e4` | `#d1d0cd` | `#1c1c1c` | `#656564` | `#23395d` | `#ffffff` | `#f4b400` | `#2b1e00` |
| 50 | Open House | Real estate agents and home services | light | `#f6f5f1` | `#ebebe7` | `#d3d4d0` | `#1d2420` | `#626763` | `#2f4f3e` | `#ffffff` | `#e07b1a` | `#2b1000` |

## Published themes and design systems

Colors from the specifications of well-known editor themes and public design systems. Familiar and plain.

**Basis (strong for the source values):** First-party values from Solarized, GOV.UK, IBM Carbon, Material Design and Apple. Each row says which published values were shifted in lightness to pass the checks. GOV.UK reports that a green start button improved click-through in its own testing, without publishing data.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 51 | Solarized Light | Docs, changelogs and developer blogs | light | `#fdf6e3` | `#f1ecdb` | `#d6d7c9` | `#073642` | `#4c6c6f` | `#014671` | `#ffffff` | `#b58900` | `#000000` |
| 52 | Civic | Public services, forms and official information | light | `#ffffff` | `#f3f3f3` | `#d8d8d8` | `#0b0c0c` | `#6d6d6d` | `#1d70b8` | `#ffffff` | `#eccd0a` | `#0b0c0c` |
| 53 | Carbon Light | Enterprise software and data products | light | `#f4f4f4` | `#e9e9e9` | `#d0d0d0` | `#161616` | `#666666` | `#0152e4` | `#ffffff` | `#f5a623` | `#161616` |
| 54 | Carbon Dark | Enterprise consoles and monitoring | dark | `#161616` | `#212121` | `#3a3a3a` | `#f4f4f4` | `#898989` | `#3579fe` | `#161616` | `#ffe14d` | `#161616` |
| 55 | Material Dark | Android-style apps and tools | dark | `#121212` | `#1c1c1c` | `#333333` | `#e0e0e0` | `#858585` | `#9864d6` | `#121212` | `#47f6e1` | `#121212` |
| 56 | System Blue | Apps and utilities that should feel native | light | `#ffffff` | `#f2f2f2` | `#d6d6d6` | `#000000` | `#6b6b6b` | `#0157a7` | `#ffffff` | `#ff8d28` | `#000000` |

Sources:

- 51 Solarized Light: Solarized base3 background, base02 ink, blue and yellow. Published value changed in lightness: brand shifted from `#268bd2`. Source: https://ethanschoonover.com/solarized/
- 52 Civic: GOV.UK text color, brand blue and focus yellow. Published value changed in lightness: spark shifted from `#ffdd00`. Source: https://design-system.service.gov.uk/styles/colour/
- 53 Carbon Light: IBM Carbon Gray 10 background, Gray 100 ink and Blue 60 (blue recalled, not re-read). Carbon names no accent: the amber is our choice. Published value changed in lightness: brand shifted from `#0f62fe`. Source: https://carbondesignsystem.com/elements/color/overview/
- 54 Carbon Dark: IBM Carbon Gray 100 background and Gray 10 ink. Blue 60 lightened for dark. The yellow is our choice. Published value changed in lightness: brand shifted from `#0f62fe`. Source: https://carbondesignsystem.com/elements/color/overview/
- 55 Material Dark: Material dark surface #121212. Purple and teal are the Material baseline dark colors (recalled, not re-read). Published value changed in lightness: brand shifted from `#bb86fc`, spark shifted from `#03dac6`. Source: https://m2.material.io/design/color/dark-theme.html
- 56 System Blue: Apple system blue and system orange (light appearance). Published value changed in lightness: brand shifted from `#0088ff`. Source: https://developer.apple.com/design/human-interface-guidelines/color

## Colorblind-safe sets

Brand and spark come from palettes that were designed to stay apart for people with color vision deficiency.

**Basis (strong):** Okabe and Ito (Color Universal Design), Paul Tol, and the IBM set. Red-green deficiency affects about 8% of men and 0.4% of women of European descent (Birch 2012). Background and ink are our choice.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 57 | Okabe-Ito Blue | Science, data and education sites | light | `#ffffff` | `#f2f2f2` | `#d6d6d6` | `#000000` | `#6b6b6b` | `#075d91` | `#ffffff` | `#e69f00` | `#000000` |
| 58 | Okabe-Ito Green | Health information and public reports | light | `#fbfbf8` | `#efefec` | `#d6d6d3` | `#111111` | `#6a6a69` | `#043f2c` | `#ffffff` | `#d55e00` | `#111111` |
| 59 | Tol High Contrast | Research groups and technical documentation | light | `#ffffff` | `#f2f2f2` | `#d6d6d6` | `#000000` | `#6b6b6b` | `#004488` | `#ffffff` | `#ddaa33` | `#000000` |
| 60 | Tol Vibrant | Dashboards and teaching material | light | `#f8f9fb` | `#eceef0` | `#d3d4d7` | `#101418` | `#686b6e` | `#034d7c` | `#ffffff` | `#ee7733` | `#101418` |
| 61 | Okabe-Ito Purple | Museums, culture and reports with charts | light | `#ffffff` | `#f2f2f2` | `#d6d6d6` | `#000000` | `#6b6b6b` | `#a15280` | `#ffffff` | `#ded124` | `#000000` |
| 62 | Tol Muted | Academic projects and long reports | light | `#fbfaf6` | `#efeeeb` | `#d6d5d4` | `#14121f` | `#6c6a71` | `#332288` | `#ffffff` | `#dcca75` | `#14121f` |
| 63 | Tol Bright | Charts, maps and classroom material | light | `#ffffff` | `#f3f3f3` | `#d9d9d9` | `#111111` | `#6b6b6b` | `#336597` | `#ffffff` | `#ccbb44` | `#111111` |
| 64 | Tol Teal | Environmental data and field research | light | `#fafbfb` | `#eeeff0` | `#d5d6d7` | `#101418` | `#696c6e` | `#055349` | `#ffffff` | `#ee7733` | `#101418` |
| 65 | IBM Safe | Product pages with charts and status colors | light | `#ffffff` | `#f3f3f3` | `#dadada` | `#161616` | `#6f6f6f` | `#3a5fcb` | `#ffffff` | `#ffb000` | `#161616` |

Sources:

- 57 Okabe-Ito Blue: Okabe-Ito blue and orange. Published value changed in lightness: brand shifted from `#0072b2`. Source: https://jfly.uni-koeln.de/color/
- 58 Okabe-Ito Green: Okabe-Ito bluish green and vermillion. Published value changed in lightness: brand shifted from `#009e73`. Source: https://jfly.uni-koeln.de/color/
- 59 Tol High Contrast: Paul Tol's high-contrast blue and yellow. Source: https://sronpersonalpages.nl/~pault/
- 60 Tol Vibrant: Paul Tol's vibrant blue and orange. Published value changed in lightness: brand shifted from `#0077bb`. Source: https://sronpersonalpages.nl/~pault/
- 61 Okabe-Ito Purple: Okabe-Ito reddish purple and yellow. Published value changed in lightness: brand shifted from `#cc79a7`, spark shifted from `#f0e442`. Source: https://jfly.uni-koeln.de/color/
- 62 Tol Muted: Paul Tol's muted indigo and sand. Published value changed in lightness: spark shifted from `#ddcc77`. Source: https://sronpersonalpages.nl/~pault/
- 63 Tol Bright: Paul Tol's bright blue and yellow. Published value changed in lightness: brand shifted from `#4477aa`. Source: https://sronpersonalpages.nl/~pault/
- 64 Tol Teal: Paul Tol's vibrant teal and orange. Published value changed in lightness: brand shifted from `#009988`. Source: https://sronpersonalpages.nl/~pault/
- 65 IBM Safe: IBM colorblind-safe blue and yellow (from a secondary listing, not an IBM page). Published value changed in lightness: brand shifted from `#648fff`. Source: https://davidmathlogic.com/colorblind/

## Print and paper

Grounds and inks borrowed from real printing. A page that is not white is rarer than any brand hue.

**Basis (moderate):** Financial Times paper color and house colors (paper value from a secondary source, the others recalled), and community-published screen values for Risograph inks. Paper colors for riso and kraft are our approximations.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 66 | Salmon Paper | Finance writing, analysis and newsletters | light | `#fff1e5` | `#f5e7dc` | `#ded2c8` | `#33302e` | `#6c6661` | `#0f5499` | `#ffffff` | `#ff8833` | `#33302e` |
| 67 | Riso Blue and Pink | Zines, posters and indie publishing | light | `#f6f1e7` | `#ebe6dc` | `#d1cdc5` | `#111111` | `#686662` | `#024875` | `#ffffff` | `#ff48b0` | `#111111` |
| 68 | Riso Teal and Sunflower | Illustration shops and print studios | light | `#f6f1e7` | `#ebe6dc` | `#d1cdc5` | `#111111` | `#686662` | `#0e7177` | `#ffffff` | `#ffb511` | `#111111` |
| 69 | Riso Purple and Yellow | Events, gigs and small festivals | light | `#f6f1e7` | `#ebe6dc` | `#d1cdc5` | `#111111` | `#686662` | `#7358a3` | `#ffffff` | `#d8c406` | `#111111` |
| 70 | Riso Burgundy and Aqua | Record labels, cafes and small presses | light | `#f6f1e7` | `#ebe6dc` | `#d1cdc5` | `#111111` | `#686662` | `#904d71` | `#ffffff` | `#5ec8e5` | `#111111` |
| 71 | Kraft | Packaging, handmade goods and market stalls | light | `#dcc7a3` | `#d3be9c` | `#beab8b` | `#1f1710` | `#584c3c` | `#0e4050` | `#ffffff` | `#d2691e` | `#1f1710` |

Sources:

- 66 Salmon Paper: FT paper, text, oxford blue and mandarin (paper from a secondary source, the others recalled). Source: https://en.wikipedia.org/wiki/Financial_Times
- 67 Riso Blue and Pink: Riso Blue and Fluorescent Pink inks on off-white paper. Published value changed in lightness: brand shifted from `#0078bf`. Source: https://rdrr.io/github/anfederico/risoinks/src/R/color.R
- 68 Riso Teal and Sunflower: Riso Teal and Sunflower inks on off-white paper. Published value changed in lightness: brand shifted from `#00838a`. Source: https://rdrr.io/github/anfederico/risoinks/src/R/color.R
- 69 Riso Purple and Yellow: Riso Purple and Yellow inks on off-white paper. Published value changed in lightness: brand shifted from `#765ba7`, spark shifted from `#ffe800`. Source: https://rdrr.io/github/anfederico/risoinks/src/R/color.R
- 70 Riso Burgundy and Aqua: Riso Burgundy and Aqua inks on off-white paper. Published value changed in lightness: brand shifted from `#914e72`. Source: https://rdrr.io/github/anfederico/risoinks/src/R/color.R
- 71 Kraft: Unbleached kraft paper. No standard color exists: all values are our approximation. Source: no color source found

## Standards and signals

Colors that standards bodies chose so that people notice them.

**Basis (strong for the source values):** ISO 3864 safety colors (hex are RAL conversions) and ANSI Z535.1 safety orange. These standards assign meanings: yellow is caution and blue is mandatory. Use them where that reading fits.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 72 | Safety Sign | Industrial services, logistics and training | light | `#ebeeec` | `#e2e5e4` | `#d0d3d1` | `#414446` | `#606364` | `#215e8f` | `#ffffff` | `#f3ad1e` | `#414446` |
| 73 | Safety Orange | Construction, tools and outdoor gear | light | `#ffffff` | `#f3f3f3` | `#d9d9d9` | `#111111` | `#6b6b6b` | `#054a79` | `#ffffff` | `#e87600` | `#111111` |
| 74 | Safe Exit | Facilities, events and visitor information | light | `#f7f8f7` | `#ecedec` | `#d4d5d5` | `#1d2021` | `#67696a` | `#045231` | `#ffffff` | `#e87600` | `#1d2021` |

Sources:

- 72 Safety Sign: ISO 3864 signal white, signal black, mandatory blue and warning yellow. Source: https://en.wikipedia.org/wiki/ISO_3864
- 73 Safety Orange: ISO 3864 mandatory blue and the in-gamut ANSI Z535.1 safety orange. Published value changed in lightness: brand shifted from `#215e8f`. Source: https://en.wikipedia.org/wiki/Safety_orange
- 74 Safe Exit: ISO 3864 safe-condition green and the in-gamut ANSI Z535.1 safety orange. Published value changed in lightness: brand shifted from `#31865c`. Source: https://en.wikipedia.org/wiki/ISO_3864

## Design history

Named styles from design history, reduced to one brand and one spark.

**Basis (weak for the colors):** The styles are documented (Bauhaus: Kandinsky 1923; Memphis: Sottsass group, 1981; Art Deco: Paris 1925; outrun and neo-brutalism: recent web styles), but no source gives color values. Every value here is our approximation.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 75 | Bauhaus Primary | Design schools, studios and exhibitions | light | `#f4efe4` | `#e9e4d9` | `#d0cbc2` | `#111111` | `#676561` | `#1f3fae` | `#ffffff` | `#eabb0b` | `#111111` |
| 76 | Memphis | Playful shops, pop-ups and party brands | light | `#fff6ea` | `#f3ebdf` | `#dad2c8` | `#151515` | `#6e6a66` | `#045b57` | `#ffffff` | `#ff6fb5` | `#151515` |
| 77 | Deco Peacock | Cocktail bars, theatres and hotels | dark | `#0f0f10` | `#1a1a1a` | `#33312f` | `#efe6d2` | `#888379` | `#15889c` | `#0f0f10` | `#ffd870` | `#0f0f10` |
| 78 | Outrun | Synth music, retro games and night drives | dark | `#1a0b2e` | `#251638` | `#3d2f4f` | `#f3eaff` | `#8f839f` | `#db37af` | `#1a0b2e` | `#6cf2fe` | `#1a0b2e` |
| 79 | Neo-brutalist | Loud portfolios and indie products | light | `#ffe45c` | `#f2d957` | `#d6c04d` | `#000000` | `#665b25` | `#1b1bd6` | `#ffffff` | `#00c16a` | `#000000` |

Sources:

- 75 Bauhaus Primary: Blue and yellow from the Bauhaus primaries. Red is left out because a red spark reads as an error. Published value changed in lightness: spark shifted from `#f5c400`. Source: https://www.getty.edu/research/exhibitions_events/exhibitions/bauhaus/new_artist/form_color/color/
- 76 Memphis: Two of the clashing laminate colors of the Memphis group. The real style uses many more at once. Published value changed in lightness: brand shifted from `#0b7a75`. Source: https://designmuseum.org/memphis
- 77 Deco Peacock: Black and gold from Art Deco materials, with peacock blue. The V&A names no colors for the style. Published value changed in lightness: brand shifted from `#3aa0b5`, spark shifted from `#e0b84a`. Source: https://www.vam.ac.uk/articles/an-introduction-to-art-deco
- 78 Outrun: Magenta neon and cyan on dark purple, as outrun visuals are usually described. Published value changed in lightness: brand shifted from `#ff5ccf`, spark shifted from `#4af2ff`. Source: https://en.wikipedia.org/wiki/Vaporwave
- 79 Neo-brutalist: A flat bold ground with black type and primaries, after the NN/g description of neo-brutalism. Source: https://www.nngroup.com/articles/neobrutalism/

## Fit in or stand out

One palette that follows the usual colors of a category, and four that leave them on purpose.

**Basis (moderate):** Labrecque & Milne 2013: category color norms are measurable, and leaving them helps in some categories and hurts where one leader dominates. Pancer et al. 2017: green alone can lower perceived efficacy. Leaving the norm is a bet, not a guarantee.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 80 | Norm Blue | When looking like the category is the goal: software, finance, health | light | `#ffffff` | `#f3f3f4` | `#d9dadd` | `#0f172a` | `#6a6f7b` | `#1e40af` | `#ffffff` | `#f59e0b` | `#0f172a` |
| 81 | Money, Not Blue | Finance products that want to leave the blue norm | light | `#f5f5f0` | `#e9e9e5` | `#d0d0cc` | `#0c0c0c` | `#696967` | `#3b0764` | `#ffffff` | `#a2d545` | `#0c0c0c` |
| 82 | Eco, Not Green | Sustainable products that must also look effective | light | `#f6f1e7` | `#ebe6dd` | `#d4cfc6` | `#1f1b16` | `#68645d` | `#1e3a5f` | `#ffffff` | `#e07b39` | `#1f1b16` |
| 83 | Clinic, Not Blue | Health practices that want warmth over the clinical look | light | `#fff7f2` | `#f4ece7` | `#ddd3ce` | `#2a1712` | `#776863` | `#6b2140` | `#ffffff` | `#2ab7a9` | `#2a1712` |
| 84 | Tech, Not Blue | Software that wants to look unlike other software | light | `#f3efe6` | `#e8e4dc` | `#cfccc5` | `#151515` | `#656360` | `#8a3b12` | `#ffffff` | `#1fb6d9` | `#151515` |

Sources:

- 80 Norm Blue: The modal corporate choice, blue on white. Source: Labrecque & Milne 2013
- 81 Money, Not Blue: Deep violet and lime instead of the category blue. Published value changed in lightness: spark shifted from `#bef264`. Source: Labrecque & Milne 2013
- 82 Eco, Not Green: No green: green alone lowered perceived efficacy in experiments. Source: Pancer, McShane & Noseworthy 2017
- 83 Clinic, Not Blue: Plum and teal on a warm ground instead of blue on white. Source: Labrecque & Milne 2013
- 84 Tech, Not Blue: Rust and cyan on paper instead of blue or purple on white. Source: Labrecque & Milne 2013

## Colored grounds

The page itself has a tint. The background is the most recognisable part of these.

**Basis (weak):** An inference, not a finding: single hues are hard to own because competitors share them (Ward et al. 2020), so a ground that is not white differs more than a hue does. The Financial Times pink paper is the classic case. No study measures this for websites.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 85 | Mint Ground | Fresh products, personal care and wellness shops | light | `#e3f4ec` | `#d8eae2` | `#c1d3cb` | `#10231b` | `#586a62` | `#1e2f6b` | `#ffffff` | `#f6a609` | `#10231b` |
| 86 | Butter Ground | Bakeries, cafes and friendly small brands | light | `#fff3c4` | `#f4e8ba` | `#ddd1a5` | `#2a2000` | `#6e643f` | `#5b21b6` | `#ffffff` | `#14b8a6` | `#2a2000` |
| 87 | Lilac Ground | Beauty, journals and creative tools | light | `#ece6fb` | `#e2dcf1` | `#cbc5db` | `#1d1533` | `#635c77` | `#004722` | `#ffffff` | `#ec4899` | `#1d1533` |
| 88 | Sky Ground | Travel, weather and outdoor apps | light | `#e2f1fb` | `#d7e7f1` | `#c0d0db` | `#0c2233` | `#556877` | `#134e4a` | `#ffffff` | `#f97316` | `#0c2233` |
| 89 | Blush Ground | Weddings, gifts and stationery | light | `#fbe9e7` | `#f1dedc` | `#dac7c5` | `#2b1512` | `#725d5a` | `#1e3a8a` | `#ffffff` | `#f2a50c` | `#2b1512` |

Sources:

- 85 Mint Ground: Tinted ground, our values. Source: our approximation
- 86 Butter Ground: Tinted ground, our values. Source: our approximation
- 87 Lilac Ground: Tinted ground, our values. Source: our approximation
- 88 Sky Ground: Tinted ground, our values. Source: our approximation
- 89 Blush Ground: Tinted ground, our values. Source: our approximation

## Dark by the guidelines

Dark themes built the way Material Design and Apple describe: dark gray, not black, and accents made lighter.

**Basis (strong for the guidance):** Material Design recommends a dark gray surface (#121212) instead of pure black and lighter, less saturated accents; Apple lightens its system colors in dark mode. For long reading, studies favour light backgrounds (Piepenbrock et al. 2013).

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 90 | Charcoal Mint | Productivity apps and note tools at night | dark | `#121212` | `#1d1d1d` | `#343434` | `#e6e6e6` | `#848484` | `#896bd7` | `#121212` | `#7af5c6` | `#121212` |
| 91 | Ink Navy | Finance and analytics with a dark theme | dark | `#0f172a` | `#1a2134` | `#31384a` | `#e2e8f0` | `#858c99` | `#308ab0` | `#0f172a` | `#ffe356` | `#0f172a` |
| 92 | Warm Dark | Reading apps, podcasts and coffee brands at night | dark | `#1c1613` | `#27201d` | `#3e3733` | `#f0e6dc` | `#938a84` | `#b5712f` | `#1c1613` | `#93f1fe` | `#1c1613` |
| 93 | Forest Dark | Outdoor brands and nature apps with a dark theme | dark | `#0f1a14` | `#1a251f` | `#313c36` | `#e3efe6` | `#818d85` | `#8b75bf` | `#0f1a14` | `#8afaab` | `#0f1a14` |
| 94 | Plum Dark | Music, fashion and evening events | dark | `#1a1020` | `#251b2b` | `#3c3242` | `#f1e6f7` | `#8e8494` | `#9f6dbc` | `#1a1020` | `#c6f432` | `#1a1020` |

Sources:

- 90 Charcoal Mint: Material dark surface, our accents. Source: https://design.google/library/material-design-dark-theme
- 91 Ink Navy: Dark navy surface, lightened accents. Source: https://design.google/library/material-design-dark-theme
- 92 Warm Dark: Warm near-black surface, lightened accents. Source: https://design.google/library/material-design-dark-theme
- 93 Forest Dark: Green-black surface, lightened accents. Source: https://design.google/library/material-design-dark-theme
- 94 Plum Dark: Plum-black surface, lightened accents. Source: https://design.google/library/material-design-dark-theme

## Enhanced contrast

Every text pair reaches 7:1, not only the body text. A sensible pick when many readers are older, or screens and light are poor.

**Basis (strong (normative)):** WCAG 2 success criterion 1.4.6 (level AAA) asks 7:1 for text. In these rows ink, muted text, brand as text, brand ink and spark ink all reach 7:1. This is about contrast only: it was not tested with older readers.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 95 | AAA Ink Blue | Government, banking and anything read by everyone | light | `#ffffff` | `#f3f3f3` | `#d8d8d8` | `#0a0a0a` | `#4f4f4f` | `#0b3d91` | `#ffffff` | `#ffb000` | `#0a0a0a` |
| 96 | AAA Forest | Public health and community information | light | `#fafaf5` | `#eeefea` | `#d5d5d0` | `#101510` | `#484c47` | `#0f4d2e` | `#ffffff` | `#f472b6` | `#000000` |
| 97 | AAA Paper | Books, archives and long reading | light | `#fbf7ee` | `#efebe3` | `#d6d2ca` | `#14110c` | `#504d47` | `#7a1f1f` | `#ffffff` | `#38bdf8` | `#14110c` |
| 98 | AAA Plum | Senior services and care homes | light | `#fffaf5` | `#f4eeea` | `#dad4d1` | `#1a0f14` | `#564c4e` | `#5c0f3a` | `#ffffff` | `#2dd4bf` | `#1a0f14` |
| 99 | AAA Teal | Transport, utilities and public notices | light | `#ffffff` | `#f3f3f3` | `#d8d8d8` | `#0a0a0a` | `#4f4f4f` | `#0b4f4a` | `#ffffff` | `#ff9e2c` | `#0a0a0a` |
| 100 | AAA Slate | Legal notices, policies and long forms | light | `#f2f4f7` | `#e7e9ec` | `#cdd0d3` | `#0d1117` | `#494c51` | `#2b2f8f` | `#ffffff` | `#f5b400` | `#0d1117` |

Sources:

- 95 AAA Ink Blue: 7:1 on every text pair. Source: https://www.w3.org/TR/WCAG22/#contrast-enhanced
- 96 AAA Forest: 7:1 on every text pair. Source: https://www.w3.org/TR/WCAG22/#contrast-enhanced
- 97 AAA Paper: 7:1 on every text pair. Source: https://www.w3.org/TR/WCAG22/#contrast-enhanced
- 98 AAA Plum: 7:1 on every text pair. Source: https://www.w3.org/TR/WCAG22/#contrast-enhanced
- 99 AAA Teal: 7:1 on every text pair. Source: https://www.w3.org/TR/WCAG22/#contrast-enhanced
- 100 AAA Slate: 7:1 on every text pair. Source: https://www.w3.org/TR/WCAG22/#contrast-enhanced

## Numbers for every palette

Ink, muted and brand are measured on the background. Brand ink on brand, spark ink on spark. "Pair" is brand against spark. "CVD" is the smallest OKLab distance between brand and spark across three simulated color vision deficiencies (Machado, Oliveira & Fernandes 2009); the limit 0.12 is ours.

| # | Name | Ink | Muted | Brand | Brand on surface | Brand ink | Spark ink | Pair | CVD | Hue gap |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Paper and Ledger | 15.7 | 5.0 | 6.8 | 6.1 | 7.5 | 7.8 | 3.5 | 0.29 | 91 |
| 2 | Newsprint | 15.4 | 5.0 | 11.0 | 9.9 | 12.4 | 7.0 | 4.9 | 0.38 | 162 |
| 3 | Bookshop | 14.4 | 5.0 | 8.7 | 7.9 | 9.9 | 6.0 | 3.8 | 0.29 | 173 |
| 4 | Letterpress | 14.0 | 5.0 | 7.9 | 7.2 | 9.5 | 8.8 | 5.0 | 0.44 | 170 |
| 5 | Sunday Magazine | 15.9 | 5.3 | 8.5 | 7.7 | 9.0 | 6.3 | 3.1 | 0.23 | 151 |
| 6 | Clear Sky | 17.1 | 5.3 | 6.4 | 5.8 | 6.7 | 8.0 | 3.1 | 0.34 | 166 |
| 7 | Signal | 17.7 | 5.3 | 7.9 | 7.1 | 7.9 | 9.7 | 5.2 | 0.40 | 148 |
| 8 | Dashboard | 14.8 | 5.1 | 8.1 | 7.4 | 8.7 | 6.4 | 3.1 | 0.23 | 138 |
| 9 | Cloud | 16.2 | 5.1 | 6.7 | 6.1 | 7.1 | 9.9 | 4.3 | 0.37 | 152 |
| 10 | Blueprint | 15.2 | 5.2 | 7.8 | 7.0 | 8.4 | 7.6 | 3.6 | 0.32 | 160 |
| 11 | Ash and Acid | 14.9 | 5.1 | 5.1 | 4.5 | 5.1 | 13.5 | 3.1 | 0.32 | 133 |
| 12 | Terminal | 16.0 | 5.3 | 4.6 | 4.1 | 4.6 | 13.9 | 3.0 | 0.29 | 158 |
| 13 | Midnight Oil | 15.1 | 5.1 | 4.6 | 4.1 | 4.6 | 13.9 | 3.0 | 0.30 | 150 |
| 14 | Graphite | 14.6 | 5.1 | 4.6 | 4.1 | 4.6 | 13.9 | 3.0 | 0.33 | 113 |
| 15 | Deep Space | 15.3 | 5.0 | 4.6 | 4.2 | 4.6 | 13.9 | 3.0 | 0.34 | 179 |
| 16 | Moss and Berry | 13.7 | 5.1 | 9.8 | 9.0 | 11.1 | 5.1 | 3.1 | 0.25 | 146 |
| 17 | Spa | 13.8 | 5.0 | 5.9 | 5.4 | 6.4 | 8.5 | 3.1 | 0.26 | 132 |
| 18 | Meadow | 14.3 | 5.1 | 8.4 | 7.6 | 8.8 | 5.3 | 3.1 | 0.22 | 114 |
| 19 | Seaside | 14.0 | 5.2 | 5.4 | 5.0 | 5.9 | 9.3 | 3.3 | 0.33 | 156 |
| 20 | Lavender Field | 14.8 | 5.0 | 6.7 | 6.0 | 7.2 | 7.8 | 3.8 | 0.33 | 168 |
| 21 | Trattoria | 15.4 | 5.3 | 7.9 | 7.2 | 8.6 | 6.2 | 3.1 | 0.23 | 115 |
| 22 | Coffee House | 14.1 | 5.3 | 8.4 | 7.7 | 9.6 | 5.5 | 3.1 | 0.26 | 135 |
| 23 | Bakery | 13.9 | 5.1 | 6.2 | 5.6 | 6.7 | 7.0 | 3.1 | 0.33 | 179 |
| 24 | Juice Bar | 14.7 | 5.2 | 6.9 | 6.3 | 7.1 | 6.5 | 3.1 | 0.23 | 112 |
| 25 | Sushi Bar | 16.5 | 5.2 | 12.2 | 11.1 | 13.1 | 7.7 | 5.7 | 0.41 | 145 |
| 26 | Private Bank | 16.1 | 5.1 | 13.5 | 12.3 | 14.6 | 7.4 | 6.2 | 0.46 | 177 |
| 27 | Ledger Green | 15.4 | 5.2 | 8.5 | 7.7 | 9.1 | 6.4 | 3.3 | 0.22 | 105 |
| 28 | Law Office | 15.9 | 5.1 | 11.8 | 10.7 | 13.0 | 5.0 | 3.1 | 0.33 | 115 |
| 29 | Fintech | 17.1 | 5.0 | 9.4 | 8.5 | 9.9 | 7.9 | 5.2 | 0.39 | 114 |
| 30 | Insurance | 15.2 | 5.1 | 6.9 | 6.3 | 7.4 | 9.3 | 4.2 | 0.39 | 164 |
| 31 | Crayon Box | 15.9 | 5.3 | 8.6 | 7.8 | 9.0 | 10.1 | 5.6 | 0.43 | 151 |
| 32 | Bubblegum | 15.2 | 5.3 | 5.9 | 5.4 | 6.3 | 8.4 | 3.5 | 0.28 | 112 |
| 33 | Toy Shop | 15.0 | 5.1 | 5.7 | 5.2 | 5.9 | 8.9 | 3.2 | 0.35 | 160 |
| 34 | Sticker | 15.2 | 5.1 | 10.6 | 9.6 | 10.9 | 4.8 | 3.1 | 0.23 | 155 |
| 35 | Arcade Day | 15.0 | 5.1 | 8.2 | 7.4 | 8.7 | 6.4 | 3.1 | 0.36 | 131 |
| 36 | Black Tie | 15.3 | 5.1 | 4.6 | 4.1 | 4.6 | 13.9 | 3.0 | 0.31 | 148 |
| 37 | Cream and Noir | 16.3 | 5.3 | 10.6 | 9.6 | 12.0 | 6.6 | 4.5 | 0.39 | 149 |
| 38 | Emerald Room | 15.9 | 5.3 | 4.6 | 4.1 | 4.6 | 13.9 | 3.0 | 0.28 | 168 |
| 39 | Rosewood | 15.5 | 5.3 | 9.2 | 8.4 | 10.2 | 5.3 | 3.1 | 0.23 | 178 |
| 40 | Marble | 16.1 | 5.1 | 10.4 | 9.5 | 11.5 | 6.7 | 4.4 | 0.38 | 171 |
| 41 | Hazard | 16.9 | 5.2 | 5.6 | 5.0 | 5.6 | 13.6 | 3.0 | 0.32 | 172 |
| 42 | Rave | 16.7 | 5.3 | 5.0 | 4.6 | 5.0 | 11.2 | 3.0 | 0.28 | 176 |
| 43 | Skate Shop | 16.8 | 5.1 | 7.7 | 7.0 | 8.7 | 6.8 | 3.3 | 0.36 | 140 |
| 44 | Cyber | 17.2 | 5.2 | 4.6 | 4.1 | 4.6 | 13.9 | 3.0 | 0.26 | 144 |
| 45 | Brutal | 21.0 | 5.3 | 9.4 | 8.4 | 9.4 | 8.1 | 4.7 | 0.31 | 113 |
| 46 | Clinic | 15.2 | 5.1 | 6.0 | 5.4 | 6.3 | 8.3 | 3.1 | 0.32 | 160 |
| 47 | Campus | 15.2 | 5.2 | 9.3 | 8.4 | 10.0 | 5.2 | 3.1 | 0.23 | 161 |
| 48 | Charity | 16.8 | 5.2 | 8.3 | 7.6 | 8.7 | 6.4 | 3.1 | 0.23 | 138 |
| 49 | Workshop | 15.2 | 5.2 | 10.3 | 9.4 | 11.6 | 8.8 | 6.3 | 0.47 | 177 |
| 50 | Open House | 14.5 | 5.3 | 8.3 | 7.6 | 9.1 | 6.0 | 3.0 | 0.24 | 103 |
| 51 | Solarized Light | 12.1 | 5.3 | 9.2 | 8.4 | 9.9 | 6.5 | 3.1 | 0.30 | 159 |
| 52 | Civic | 19.6 | 5.2 | 5.2 | 4.7 | 5.2 | 12.4 | 3.3 | 0.35 | 152 |
| 53 | Carbon Light | 16.5 | 5.2 | 5.7 | 5.2 | 6.3 | 8.9 | 3.1 | 0.33 | 171 |
| 54 | Carbon Dark | 16.5 | 5.2 | 4.6 | 4.1 | 4.6 | 13.9 | 3.0 | 0.31 | 164 |
| 55 | Material Dark | 14.2 | 5.1 | 4.6 | 4.2 | 4.6 | 13.9 | 3.0 | 0.31 | 120 |
| 56 | System Blue | 21.0 | 5.3 | 7.2 | 6.4 | 7.2 | 9.1 | 3.1 | 0.33 | 162 |
| 57 | Okabe-Ito Blue | 21.0 | 5.3 | 7.0 | 6.3 | 7.0 | 9.3 | 3.1 | 0.32 | 167 |
| 58 | Okabe-Ito Green | 18.2 | 5.2 | 11.6 | 10.4 | 12.0 | 4.9 | 3.1 | 0.22 | 118 |
| 59 | Tol High Contrast | 21.0 | 5.3 | 9.6 | 8.6 | 9.6 | 9.9 | 4.5 | 0.40 | 171 |
| 60 | Tol Vibrant | 17.6 | 5.1 | 8.5 | 7.7 | 8.9 | 6.4 | 3.1 | 0.27 | 162 |
| 61 | Okabe-Ito Purple | 21.0 | 5.3 | 5.2 | 4.7 | 5.2 | 13.3 | 3.3 | 0.31 | 119 |
| 62 | Tol Muted | 17.7 | 5.1 | 11.7 | 10.5 | 12.2 | 11.2 | 7.4 | 0.51 | 176 |
| 63 | Tol Bright | 18.9 | 5.3 | 6.1 | 5.5 | 6.1 | 9.7 | 3.1 | 0.32 | 149 |
| 64 | Tol Teal | 17.8 | 5.1 | 8.7 | 7.8 | 9.0 | 6.4 | 3.1 | 0.23 | 134 |
| 65 | IBM Safe | 18.1 | 5.0 | 5.7 | 5.1 | 5.7 | 9.9 | 3.1 | 0.34 | 170 |
| 66 | Salmon Paper | 11.8 | 5.1 | 6.9 | 6.3 | 7.6 | 5.5 | 3.2 | 0.32 | 158 |
| 67 | Riso Blue and Pink | 16.8 | 5.1 | 8.5 | 7.7 | 9.6 | 6.1 | 3.1 | 0.18 | 105 |
| 68 | Riso Teal and Sunflower | 16.8 | 5.1 | 5.1 | 4.6 | 5.8 | 10.7 | 3.3 | 0.31 | 123 |
| 69 | Riso Purple and Yellow | 16.8 | 5.1 | 5.1 | 4.6 | 5.7 | 10.6 | 3.2 | 0.31 | 163 |
| 70 | Riso Burgundy and Aqua | 16.8 | 5.1 | 5.4 | 4.8 | 6.0 | 9.8 | 3.1 | 0.27 | 129 |
| 71 | Kraft | 10.7 | 5.1 | 6.8 | 6.2 | 11.2 | 4.9 | 3.1 | 0.25 | 174 |
| 72 | Safety Sign | 8.4 | 5.2 | 5.9 | 5.4 | 6.9 | 5.0 | 3.5 | 0.35 | 169 |
| 73 | Safety Orange | 18.9 | 5.3 | 9.3 | 8.4 | 9.3 | 6.3 | 3.1 | 0.29 | 168 |
| 74 | Safe Exit | 15.4 | 5.2 | 8.7 | 7.9 | 9.3 | 5.5 | 3.1 | 0.22 | 104 |
| 75 | Bauhaus Primary | 16.5 | 5.1 | 7.7 | 7.0 | 8.8 | 10.4 | 4.9 | 0.42 | 176 |
| 76 | Memphis | 17.1 | 5.0 | 7.4 | 6.7 | 8.0 | 7.1 | 3.1 | 0.22 | 163 |
| 77 | Deco Peacock | 15.4 | 5.1 | 4.6 | 4.2 | 4.6 | 14.0 | 3.0 | 0.31 | 124 |
| 78 | Outrun | 15.9 | 5.2 | 4.6 | 4.1 | 4.6 | 13.9 | 3.0 | 0.26 | 138 |
| 79 | Neo-brutalist | 16.5 | 5.3 | 7.6 | 6.8 | 9.7 | 8.8 | 4.1 | 0.29 | 114 |
| 80 | Norm Blue | 17.9 | 5.0 | 8.7 | 7.9 | 8.7 | 8.3 | 4.1 | 0.39 | 164 |
| 81 | Money, Not Blue | 17.9 | 5.0 | 13.7 | 12.3 | 15.0 | 11.3 | 8.7 | 0.53 | 176 |
| 82 | Eco, Not Green | 15.2 | 5.2 | 10.2 | 9.3 | 11.5 | 5.8 | 3.9 | 0.31 | 155 |
| 83 | Clinic, Not Blue | 16.1 | 5.0 | 10.4 | 9.4 | 11.0 | 6.9 | 4.4 | 0.32 | 173 |
| 84 | Tech, Not Blue | 15.9 | 5.2 | 6.7 | 6.1 | 7.7 | 7.6 | 3.2 | 0.30 | 175 |
| 85 | Mint Ground | 14.4 | 5.0 | 11.0 | 10.0 | 12.5 | 8.1 | 6.2 | 0.47 | 166 |
| 86 | Butter Ground | 14.5 | 5.3 | 8.1 | 7.3 | 9.0 | 6.5 | 3.6 | 0.32 | 110 |
| 87 | Lilac Ground | 14.3 | 5.2 | 9.0 | 8.2 | 10.9 | 4.9 | 3.1 | 0.22 | 159 |
| 88 | Sky Ground | 14.1 | 5.0 | 8.2 | 7.5 | 9.5 | 5.8 | 3.4 | 0.25 | 141 |
| 89 | Blush Ground | 14.7 | 5.2 | 8.8 | 8.0 | 10.4 | 8.3 | 5.0 | 0.43 | 169 |
| 90 | Charcoal Mint | 15.0 | 5.0 | 4.6 | 4.1 | 4.6 | 14.0 | 3.1 | 0.31 | 128 |
| 91 | Ink Navy | 14.5 | 5.3 | 4.6 | 4.1 | 4.6 | 13.9 | 3.0 | 0.33 | 132 |
| 92 | Warm Dark | 14.5 | 5.3 | 4.6 | 4.1 | 4.6 | 13.9 | 3.0 | 0.32 | 146 |
| 93 | Forest Dark | 15.1 | 5.2 | 4.6 | 4.1 | 4.6 | 13.9 | 3.0 | 0.31 | 145 |
| 94 | Plum Dark | 15.3 | 5.2 | 4.7 | 4.2 | 4.7 | 14.4 | 3.0 | 0.30 | 171 |
| 95 | AAA Ink Blue | 19.8 | 8.2 | 10.0 | 9.1 | 10.0 | 10.8 | 5.5 | 0.43 | 176 |
| 96 | AAA Forest | 17.6 | 8.4 | 9.5 | 8.6 | 9.9 | 7.9 | 3.7 | 0.28 | 167 |
| 97 | AAA Paper | 17.6 | 7.9 | 9.6 | 8.6 | 10.3 | 8.8 | 4.8 | 0.39 | 153 |
| 98 | AAA Plum | 18.0 | 8.0 | 12.8 | 11.5 | 13.3 | 10.1 | 7.1 | 0.45 | 170 |
| 99 | AAA Teal | 19.8 | 8.2 | 9.4 | 8.5 | 9.4 | 9.6 | 4.6 | 0.35 | 123 |
| 100 | AAA Slate | 17.2 | 7.8 | 10.0 | 9.1 | 11.0 | 10.3 | 6.0 | 0.46 | 168 |
