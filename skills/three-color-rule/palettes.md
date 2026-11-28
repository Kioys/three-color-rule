# Ready palettes

50 palettes for the three-color rule. Each one is a base (background and ink), a brand and a spark.
Use them when the project has no colors yet. If the project has a palette, keep it and ignore this file.

How to use one:

1. Pick by purpose, not by taste: read the "Good for" column and choose the row that fits what the page is for.
2. Copy the row into the token block. `Surface`, `Muted` and `Line` are neutrals already mixed from the background and the ink. For a hover shade, make the brand or the spark a little darker on a light theme and a little lighter on a dark theme.
3. Tell the user which palette you picked, by name, and why. Offer one alternative from another group.
4. Change a value only if the user asks or their logo needs it. Then check the new pairs with the script.

Every row was checked by `tools/build-palettes.mjs` in the repo:
ink on background at 7:1 or more, muted text at 5:1 or more, brand readable as text on the background (4.5:1),
brand ink on brand and spark ink on spark at 4.5:1 or more, brand and spark at least 90 degrees of hue apart,
and no spark in the red range that reads as an error. Light or dark is the theme of the base.
The spark is checked as a fill with its ink on top. It is not checked as a text color: on a light background
most sparks fail as text, so use a darker shade of the same hue for a spark-colored word and check it.

They are starting points. They were checked for contrast, not tested with real visitors.

## Warm paper

Off-white paper and dark ink. Calm and readable. For pages where people read before they act.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Paper and Ledger | Tools and services for freelancers and small studios | light | `#f6f3ec` | `#ebe8e1` | `#d3d0ca` | `#1b1a17` | `#6a6864` | `#1f5f4a` | `#ffffff` | `#e7a52e` | `#2a1c00` |
| 2 | Newsprint | Newsletters, blogs and independent media | light | `#f4f1ea` | `#e9e6e0` | `#d1cfc9` | `#1a1a1a` | `#686765` | `#1d3557` | `#ffffff` | `#f08a24` | `#2b1400` |
| 3 | Bookshop | Authors, book launches and small publishers | light | `#f7f0e3` | `#ede5d9` | `#d6cec2` | `#2b1d14` | `#70655a` | `#7a2338` | `#ffffff` | `#2bb3a3` | `#062925` |
| 4 | Letterpress | Writers, consultants and personal sites | light | `#efe9dd` | `#e5dfd3` | `#cec8bd` | `#201c18` | `#66625b` | `#2a3f8f` | `#ffffff` | `#f2b134` | `#2a1c00` |
| 5 | Sunday Magazine | Lifestyle writing, recipes and slow content | light | `#fbf7f0` | `#f0ece5` | `#d8d4cd` | `#221b16` | `#6c6660` | `#2f5d3a` | `#ffffff` | `#f06a9b` | `#2e0412` |

## Clean product

Cool whites and one confident hue. The safe choice for software, where blue and its neighbours signal trust.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 6 | Clear Sky | B2B software and admin tools | light | `#f8fafc` | `#eceff2` | `#d3d6da` | `#0f172a` | `#636976` | `#1d4ed8` | `#ffffff` | `#f59e0b` | `#2a1700` |
| 7 | Signal | Developer tools and APIs with a light theme | light | `#ffffff` | `#f3f3f4` | `#d9dadc` | `#111827` | `#676b75` | `#4338ca` | `#ffffff` | `#a3e635` | `#1a2e05` |
| 8 | Dashboard | Analytics, reporting and internal apps | light | `#f5f7fa` | `#eaecf0` | `#d2d5da` | `#1a2233` | `#646a77` | `#0f766e` | `#ffffff` | `#f97316` | `#2b0f00` |
| 9 | Cloud | AI products and productivity apps | light | `#f7f8fc` | `#ecedf2` | `#d3d4db` | `#171a2b` | `#686a76` | `#6d28d9` | `#ffffff` | `#fbbf24` | `#2a1c00` |
| 10 | Blueprint | Engineering, hardware and technical services | light | `#f3f6fb` | `#e7ebf1` | `#ced4dc` | `#0b1f3a` | `#5a687c` | `#0b4f8a` | `#ffffff` | `#ff8a3d` | `#2b1000` |

## Dark and technical

Near-black bases. On dark, the brand is a light tint and the spark can be very bright.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 11 | Ash and Acid | Developer products that want an edge: ash black, blue, acid green | dark | `#141516` | `#1f2020` | `#363737` | `#e8e8e6` | `#868786` | `#6ea8fe` | `#0a1a33` | `#c6ff3d` | `#1a2600` |
| 12 | Terminal | Command-line tools and open source projects | dark | `#0d1117` | `#181c22` | `#30343a` | `#e6edf3` | `#82888e` | `#3fb950` | `#04200b` | `#f778ba` | `#33061d` |
| 13 | Midnight Oil | AI tools, note apps and night-time products | dark | `#101425` | `#1b1f2f` | `#323646` | `#e7e9f5` | `#848795` | `#a78bfa` | `#1b0f40` | `#fbbf24` | `#2a1c00` |
| 14 | Graphite | Design tools, portfolios and agencies | dark | `#1a1b1e` | `#252528` | `#3c3c3f` | `#ececec` | `#8b8c8d` | `#5ad1e6` | `#04262d` | `#ff9f43` | `#2b1400` |
| 15 | Deep Space | Infrastructure, security and data platforms | dark | `#0b0f1a` | `#161a25` | `#2d313d` | `#dfe6f5` | `#7d8390` | `#7aa2ff` | `#081a40` | `#ffd166` | `#2b1f00` |

## Nature and wellness

Greens and soft earth tones. Green is the usual signal for health, growth and sustainability.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 16 | Moss and Berry | Organic products, gardens and farm shops | light | `#f4f1e8` | `#e9e7de` | `#d2d1c8` | `#20261f` | `#64675f` | `#4a6741` | `#ffffff` | `#d65c9a` | `#2e0418` |
| 17 | Spa | Wellness, massage and yoga studios | light | `#f3f7f5` | `#e8edeb` | `#d1d6d4` | `#1c2a27` | `#616c69` | `#2a6f6b` | `#ffffff` | `#f4a261` | `#2b1400` |
| 18 | Meadow | Outdoor activities, hiking and eco projects | light | `#fafaf2` | `#eff0e7` | `#d7d9cf` | `#1f2a17` | `#656d5d` | `#2d6a4f` | `#ffffff` | `#7c3aed` | `#ffffff` |
| 19 | Seaside | Travel, rentals and coastal businesses | light | `#f2f7fa` | `#e7edf0` | `#ced6db` | `#14283a` | `#5b6a77` | `#1b6b93` | `#ffffff` | `#f2b84b` | `#2a1c00` |
| 20 | Lavender Field | Mental health, coaching and calm apps | light | `#f7f5fb` | `#eceaf1` | `#d5d3db` | `#231f33` | `#6b6877` | `#5b4b9a` | `#ffffff` | `#a6c933` | `#232b00` |

## Food and hospitality

Warm bases and appetite colors. Warm reds, browns and oranges are the convention for food.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 21 | Trattoria | Restaurants and family kitchens | light | `#fbf5ea` | `#f1eadf` | `#dad2c7` | `#2a1a12` | `#71645b` | `#a3331f` | `#ffffff` | `#4caf5a` | `#06210b` |
| 22 | Coffee House | Cafes, roasters and bakeries with a quiet tone | light | `#f5efe6` | `#ebe5dc` | `#d5cec5` | `#2b1e16` | `#6c6159` | `#7a4a2b` | `#ffffff` | `#1fa39a` | `#00201d` |
| 23 | Bakery | Bakeries, classes and homemade food | light | `#fdf6ec` | `#f3ebe2` | `#ddd4ca` | `#33241a` | `#74675d` | `#9a4f12` | `#ffffff` | `#2563eb` | `#ffffff` |
| 24 | Juice Bar | Fresh food, smoothies and healthy takeaway | light | `#fffdf5` | `#f4f2ea` | `#dbdbd1` | `#1f2a12` | `#676e5b` | `#c2410c` | `#ffffff` | `#22c55e` | `#052e16` |
| 25 | Sushi Bar | Modern restaurants, bars and delivery | light | `#f7f7f4` | `#ecece9` | `#d3d3d2` | `#16181d` | `#67686a` | `#1f2f56` | `#ffffff` | `#ff8c42` | `#2b1000` |

## Money and trust

Deep blues and greens with a gold or warm spark. For pages that must feel safe before they sell.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 26 | Private Bank | Wealth, accounting and premium advisory | light | `#f7f6f2` | `#ebebe8` | `#d2d3d2` | `#111a2c` | `#646973` | `#14284b` | `#ffffff` | `#d4a017` | `#231800` |
| 27 | Ledger Green | Bookkeeping, tax and invoicing tools | light | `#f5f8f6` | `#eaedeb` | `#d0d6d3` | `#10231c` | `#5e6b66` | `#14532d` | `#ffffff` | `#f97316` | `#2b0f00` |
| 28 | Law Office | Legal services and formal consultancies | light | `#f6f4f1` | `#ebe9e6` | `#d3d1ce` | `#1c1917` | `#6a6865` | `#6b1f2a` | `#ffffff` | `#2f6fde` | `#ffffff` |
| 29 | Fintech | Payment apps, wallets and money products for consumers | light | `#f6f8ff` | `#eaedf5` | `#d1d3de` | `#0e1330` | `#666a7f` | `#3730a3` | `#ffffff` | `#34d399` | `#022c22` |
| 30 | Insurance | Insurance, pensions and comparison sites | light | `#f4f8fb` | `#e9edf1` | `#cfd6db` | `#0f2233` | `#5d6b77` | `#0e5a8a` | `#ffffff` | `#ffb703` | `#2b1e00` |

## Playful and creative

Saturated pairs on a soft base. For products that should feel fun, young or handmade.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 31 | Crayon Box | Kids products, toys and family activities | light | `#fffaf0` | `#f4efe7` | `#dbd6d3` | `#1f1a3d` | `#6b667a` | `#5b21b6` | `#ffffff` | `#ffc233` | `#2b1e00` |
| 32 | Bubblegum | Beauty, nails and pop culture shops | light | `#fff5f9` | `#f5eaef` | `#dfd0d9` | `#3a1030` | `#7d5e74` | `#a21caf` | `#ffffff` | `#22d3ee` | `#062a30` |
| 33 | Toy Shop | Games, hobby shops and learning apps for children | light | `#f5fbff` | `#eaf0f5` | `#d0d9e0` | `#10243e` | `#5e6d80` | `#0369a1` | `#ffffff` | `#f5b400` | `#2b1e00` |
| 34 | Sticker | Illustrators, makers and craft shops | light | `#fffbeb` | `#f4f0e1` | `#dcd8ca` | `#27221a` | `#706c61` | `#15803d` | `#ffffff` | `#ec4899` | `#3b0a22` |
| 35 | Arcade Day | Events, communities and creator tools | light | `#f8f7ff` | `#edecf6` | `#d5d4e2` | `#1e1b4b` | `#686688` | `#4f46e5` | `#ffffff` | `#f97316` | `#2b0f00` |

## Luxury and fashion

Dark neutrals, cream and metal tones, with lots of empty space. The product photo is the hero.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 36 | Black Tie | Watches, jewelry and premium goods | dark | `#121110` | `#1d1c1a` | `#353331` | `#ece7df` | `#888580` | `#7fb4cf` | `#06222e` | `#e2b659` | `#2a1c00` |
| 37 | Cream and Noir | Fashion labels and boutique hotels | light | `#f5f0e6` | `#eae5db` | `#d1cdc4` | `#15130f` | `#66635c` | `#3b2f5c` | `#ffffff` | `#c9971c` | `#231800` |
| 38 | Emerald Room | Cocktail bars, perfume and evening brands | dark | `#0e1512` | `#19201d` | `#313834` | `#e9efe9` | `#848b86` | `#5ec49a` | `#04261a` | `#f2a6c4` | `#3b0a22` |
| 39 | Rosewood | Weddings, florists and interior design | light | `#f9f3f0` | `#efe8e5` | `#d8d0ce` | `#2a1719` | `#706262` | `#7d2a45` | `#ffffff` | `#2f9e8f` | `#001f1b` |
| 40 | Marble | Architecture, galleries and high-end real estate | light | `#f4f4f2` | `#e9e9e7` | `#d1d1d0` | `#18181b` | `#676768` | `#1e3a5f` | `#ffffff` | `#c79a2b` | `#231800` |

## Bold and acid

High contrast and neon sparks. Loud on purpose. For streetwear, music, games and launches.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 41 | Hazard | Streetwear drops and limited releases | dark | `#111111` | `#1c1c1c` | `#353535` | `#f2f2f2` | `#868686` | `#9b85ff` | `#150a40` | `#e6ff00` | `#232800` |
| 42 | Rave | Music, festivals and night events | dark | `#0c0a14` | `#171520` | `#302e3a` | `#efeaff` | `#878393` | `#ff6fdc` | `#3b0530` | `#3dffb5` | `#00301e` |
| 43 | Skate Shop | Sports gear and youth brands on a light page | light | `#f2f2ee` | `#e7e7e3` | `#cececb` | `#111111` | `#666665` | `#2b2bd6` | `#ffffff` | `#ff7a00` | `#2b1000` |
| 44 | Cyber | Games, esports and crypto projects | dark | `#0a0f14` | `#151b20` | `#2c343a` | `#dff6ff` | `#79878e` | `#22d3ee` | `#062a30` | `#ff5fb0` | `#33061d` |
| 45 | Brutal | Brutalist portfolios and art projects: pure white, pure black | light | `#ffffff` | `#f2f2f2` | `#d6d6d6` | `#000000` | `#6b6b6b` | `#0000ee` | `#ffffff` | `#00d26a` | `#00260f` |

## Care and community

Friendly and clear. For clinics, schools, charities and local services.

| # | Name | Good for | Theme | Background | Surface | Line | Ink | Muted | Brand | Brand ink | Spark | Spark ink |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 46 | Clinic | Doctors, dentists and health services | light | `#f5fafc` | `#eaeff2` | `#d0d8db` | `#10242e` | `#5e6d74` | `#0b6e99` | `#ffffff` | `#f6a609` | `#2a1a00` |
| 47 | Campus | Schools, courses and academies | light | `#f8f6f1` | `#edebe7` | `#d5d4d1` | `#1b1f2a` | `#66686e` | `#7a1f3d` | `#ffffff` | `#1fa37a` | `#00231a` |
| 48 | Charity | Nonprofits, fundraising and volunteer groups | light | `#fff9f2` | `#f4eee7` | `#dcd5ce` | `#24160f` | `#736861` | `#0f766e` | `#ffffff` | `#f97316` | `#2b0f00` |
| 49 | Workshop | Trades, repairs and local services | light | `#f3f2ef` | `#e8e7e4` | `#d1d0cd` | `#1c1c1c` | `#656564` | `#23395d` | `#ffffff` | `#f4b400` | `#2b1e00` |
| 50 | Open House | Real estate agents and home services | light | `#f6f5f1` | `#ebebe7` | `#d3d4d0` | `#1d2420` | `#626763` | `#2f4f3e` | `#ffffff` | `#e07b1a` | `#2b1000` |

## Contrast of every palette

Ink, muted and brand are measured on the background. Brand ink on brand, spark ink on spark.

| # | Name | Ink | Muted | Brand | Brand ink | Spark ink | Hue gap |
|---|---|---|---|---|---|---|---|
| 1 | Paper and Ledger | 15.7 | 5.0 | 6.8 | 7.5 | 7.8 | 91 |
| 2 | Newsprint | 15.4 | 5.0 | 11.0 | 12.4 | 7.0 | 162 |
| 3 | Bookshop | 14.4 | 5.0 | 8.7 | 9.9 | 6.0 | 173 |
| 4 | Letterpress | 14.0 | 5.0 | 7.9 | 9.5 | 8.8 | 170 |
| 5 | Sunday Magazine | 15.9 | 5.3 | 7.2 | 7.6 | 6.3 | 150 |
| 6 | Clear Sky | 17.1 | 5.3 | 6.4 | 6.7 | 8.0 | 166 |
| 7 | Signal | 17.7 | 5.3 | 7.9 | 7.9 | 9.7 | 148 |
| 8 | Dashboard | 14.8 | 5.1 | 5.1 | 5.5 | 6.4 | 139 |
| 9 | Cloud | 16.2 | 5.1 | 6.7 | 7.1 | 9.9 | 152 |
| 10 | Blueprint | 15.2 | 5.2 | 7.8 | 8.4 | 7.6 | 160 |
| 11 | Ash and Acid | 14.9 | 5.1 | 7.6 | 7.2 | 13.5 | 133 |
| 12 | Terminal | 16.0 | 5.3 | 7.4 | 6.8 | 7.0 | 156 |
| 13 | Midnight Oil | 15.1 | 5.1 | 6.7 | 6.5 | 9.9 | 151 |
| 14 | Graphite | 14.6 | 5.1 | 9.6 | 8.9 | 8.6 | 150 |
| 15 | Deep Space | 15.3 | 5.0 | 7.7 | 6.8 | 11.2 | 179 |
| 16 | Moss and Berry | 13.7 | 5.1 | 5.6 | 6.3 | 5.1 | 147 |
| 17 | Spa | 13.8 | 5.0 | 5.4 | 5.9 | 8.5 | 132 |
| 18 | Meadow | 14.3 | 5.1 | 6.1 | 6.4 | 5.7 | 131 |
| 19 | Seaside | 14.0 | 5.2 | 5.4 | 5.9 | 9.3 | 156 |
| 20 | Lavender Field | 14.8 | 5.0 | 6.7 | 7.2 | 7.8 | 168 |
| 21 | Trattoria | 15.4 | 5.3 | 6.3 | 6.9 | 6.2 | 114 |
| 22 | Coffee House | 14.1 | 5.3 | 6.5 | 7.4 | 5.5 | 135 |
| 23 | Bakery | 13.9 | 5.1 | 5.6 | 6.0 | 5.2 | 150 |
| 24 | Juice Bar | 14.7 | 5.2 | 5.1 | 5.2 | 6.5 | 111 |
| 25 | Sushi Bar | 16.5 | 5.2 | 12.2 | 13.1 | 7.7 | 145 |
| 26 | Private Bank | 16.1 | 5.1 | 13.5 | 14.6 | 7.4 | 177 |
| 27 | Ledger Green | 15.4 | 5.2 | 8.5 | 9.1 | 6.4 | 105 |
| 28 | Law Office | 15.9 | 5.1 | 10.3 | 11.3 | 4.7 | 115 |
| 29 | Fintech | 17.1 | 5.0 | 9.4 | 9.9 | 7.9 | 114 |
| 30 | Insurance | 15.2 | 5.1 | 6.9 | 7.4 | 9.3 | 164 |
| 31 | Crayon Box | 15.9 | 5.3 | 8.6 | 9.0 | 10.1 | 151 |
| 32 | Bubblegum | 15.2 | 5.3 | 5.9 | 6.3 | 8.4 | 112 |
| 33 | Toy Shop | 15.0 | 5.1 | 5.7 | 5.9 | 8.9 | 160 |
| 34 | Sticker | 15.2 | 5.1 | 4.8 | 5.0 | 4.8 | 156 |
| 35 | Arcade Day | 15.0 | 5.1 | 5.9 | 6.3 | 6.4 | 131 |
| 36 | Black Tie | 15.3 | 5.1 | 8.4 | 7.3 | 8.8 | 147 |
| 37 | Cream and Noir | 16.3 | 5.3 | 10.6 | 12.0 | 6.6 | 149 |
| 38 | Emerald Room | 15.9 | 5.3 | 8.7 | 7.6 | 8.8 | 170 |
| 39 | Rosewood | 15.5 | 5.3 | 8.3 | 9.2 | 5.3 | 178 |
| 40 | Marble | 16.1 | 5.1 | 10.4 | 11.5 | 6.7 | 171 |
| 41 | Hazard | 16.9 | 5.2 | 6.5 | 6.3 | 13.6 | 173 |
| 42 | Rave | 16.7 | 5.3 | 8.0 | 6.8 | 11.2 | 176 |
| 43 | Skate Shop | 16.8 | 5.1 | 7.7 | 8.7 | 6.8 | 140 |
| 44 | Cyber | 17.2 | 5.2 | 10.6 | 8.4 | 6.3 | 141 |
| 45 | Brutal | 21.0 | 5.3 | 9.4 | 9.4 | 8.1 | 113 |
| 46 | Clinic | 15.2 | 5.1 | 5.4 | 5.7 | 8.3 | 161 |
| 47 | Campus | 15.2 | 5.2 | 9.3 | 10.0 | 5.2 | 161 |
| 48 | Charity | 16.8 | 5.2 | 5.2 | 5.5 | 6.4 | 139 |
| 49 | Workshop | 15.2 | 5.2 | 10.3 | 11.6 | 8.8 | 177 |
| 50 | Open House | 14.5 | 5.3 | 8.3 | 9.1 | 6.0 | 103 |
