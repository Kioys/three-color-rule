// The palettes. Edit here, then run: node tools/build-palettes.mjs
// bg/ink = base, brand + brandInk (text on brand), spark + sparkInk (text on spark).

export const groups = [
  {
    name: 'Warm paper',
    note: 'Off-white paper and dark ink. Calm and readable. For pages where people read before they act.',
    palettes: [
      { name: 'Paper and Ledger', for: 'Tools and services for freelancers and small studios', bg: '#f6f3ec', ink: '#1b1a17', brand: '#1f5f4a', brandInk: '#ffffff', spark: '#e7a52e', sparkInk: '#2a1c00' },
      { name: 'Newsprint', for: 'Newsletters, blogs and independent media', bg: '#f4f1ea', ink: '#1a1a1a', brand: '#1d3557', brandInk: '#ffffff', spark: '#f08a24', sparkInk: '#2b1400' },
      { name: 'Bookshop', for: 'Authors, book launches and small publishers', bg: '#f7f0e3', ink: '#2b1d14', brand: '#7a2338', brandInk: '#ffffff', spark: '#2bb3a3', sparkInk: '#062925' },
      { name: 'Letterpress', for: 'Writers, consultants and personal sites', bg: '#efe9dd', ink: '#201c18', brand: '#2a3f8f', brandInk: '#ffffff', spark: '#f2b134', sparkInk: '#2a1c00' },
      { name: 'Sunday Magazine', for: 'Lifestyle writing, recipes and slow content', bg: '#fbf7f0', ink: '#221b16', brand: '#2f5d3a', brandInk: '#ffffff', spark: '#f06a9b', sparkInk: '#2e0412' },
    ],
  },
  {
    name: 'Clean product',
    note: 'Cool whites and one confident hue. The safe choice for software, where blue and its neighbours signal trust.',
    palettes: [
      { name: 'Clear Sky', for: 'B2B software and admin tools', bg: '#f8fafc', ink: '#0f172a', brand: '#1d4ed8', brandInk: '#ffffff', spark: '#f59e0b', sparkInk: '#2a1700' },
      { name: 'Signal', for: 'Developer tools and APIs with a light theme', bg: '#ffffff', ink: '#111827', brand: '#4338ca', brandInk: '#ffffff', spark: '#a3e635', sparkInk: '#1a2e05' },
      { name: 'Dashboard', for: 'Analytics, reporting and internal apps', bg: '#f5f7fa', ink: '#1a2233', brand: '#0f766e', brandInk: '#ffffff', spark: '#f97316', sparkInk: '#2b0f00' },
      { name: 'Cloud', for: 'AI products and productivity apps', bg: '#f7f8fc', ink: '#171a2b', brand: '#6d28d9', brandInk: '#ffffff', spark: '#fbbf24', sparkInk: '#2a1c00' },
      { name: 'Blueprint', for: 'Engineering, hardware and technical services', bg: '#f3f6fb', ink: '#0b1f3a', brand: '#0b4f8a', brandInk: '#ffffff', spark: '#ff8a3d', sparkInk: '#2b1000' },
    ],
  },
  {
    name: 'Dark and technical',
    note: 'Near-black bases. On dark, the brand is a light tint and the spark can be very bright.',
    palettes: [
      { name: 'Ash and Acid', for: 'Developer products that want an edge: ash black, blue, acid green', bg: '#141516', ink: '#e8e8e6', brand: '#6ea8fe', brandInk: '#0a1a33', spark: '#c6ff3d', sparkInk: '#1a2600' },
      { name: 'Terminal', for: 'Command-line tools and open source projects', bg: '#0d1117', ink: '#e6edf3', brand: '#3fb950', brandInk: '#04200b', spark: '#f778ba', sparkInk: '#33061d' },
      { name: 'Midnight Oil', for: 'AI tools, note apps and night-time products', bg: '#101425', ink: '#e7e9f5', brand: '#a78bfa', brandInk: '#1b0f40', spark: '#fbbf24', sparkInk: '#2a1c00' },
      { name: 'Graphite', for: 'Design tools, portfolios and agencies', bg: '#1a1b1e', ink: '#ececec', brand: '#5ad1e6', brandInk: '#04262d', spark: '#ff9f43', sparkInk: '#2b1400' },
      { name: 'Deep Space', for: 'Infrastructure, security and data platforms', bg: '#0b0f1a', ink: '#dfe6f5', brand: '#7aa2ff', brandInk: '#081a40', spark: '#ffd166', sparkInk: '#2b1f00' },
    ],
  },
  {
    name: 'Nature and wellness',
    note: 'Greens and soft earth tones. Green is the usual signal for health, growth and sustainability.',
    palettes: [
      { name: 'Moss and Berry', for: 'Organic products, gardens and farm shops', bg: '#f4f1e8', ink: '#20261f', brand: '#4a6741', brandInk: '#ffffff', spark: '#d65c9a', sparkInk: '#2e0418' },
      { name: 'Spa', for: 'Wellness, massage and yoga studios', bg: '#f3f7f5', ink: '#1c2a27', brand: '#2a6f6b', brandInk: '#ffffff', spark: '#f4a261', sparkInk: '#2b1400' },
      { name: 'Meadow', for: 'Outdoor activities, hiking and eco projects', bg: '#fafaf2', ink: '#1f2a17', brand: '#2d6a4f', brandInk: '#ffffff', spark: '#7c3aed', sparkInk: '#ffffff' },
      { name: 'Seaside', for: 'Travel, rentals and coastal businesses', bg: '#f2f7fa', ink: '#14283a', brand: '#1b6b93', brandInk: '#ffffff', spark: '#f2b84b', sparkInk: '#2a1c00' },
      { name: 'Lavender Field', for: 'Mental health, coaching and calm apps', bg: '#f7f5fb', ink: '#231f33', brand: '#5b4b9a', brandInk: '#ffffff', spark: '#a6c933', sparkInk: '#232b00' },
    ],
  },
  {
    name: 'Food and hospitality',
    note: 'Warm bases and appetite colors. Warm reds, browns and oranges are the convention for food.',
    palettes: [
      { name: 'Trattoria', for: 'Restaurants and family kitchens', bg: '#fbf5ea', ink: '#2a1a12', brand: '#a3331f', brandInk: '#ffffff', spark: '#4caf5a', sparkInk: '#06210b' },
      { name: 'Coffee House', for: 'Cafes, roasters and bakeries with a quiet tone', bg: '#f5efe6', ink: '#2b1e16', brand: '#7a4a2b', brandInk: '#ffffff', spark: '#1fa39a', sparkInk: '#00201d' },
      { name: 'Bakery', for: 'Bakeries, classes and homemade food', bg: '#fdf6ec', ink: '#33241a', brand: '#9a4f12', brandInk: '#ffffff', spark: '#2563eb', sparkInk: '#ffffff' },
      { name: 'Juice Bar', for: 'Fresh food, smoothies and healthy takeaway', bg: '#fffdf5', ink: '#1f2a12', brand: '#c2410c', brandInk: '#ffffff', spark: '#22c55e', sparkInk: '#052e16' },
      { name: 'Sushi Bar', for: 'Modern restaurants, bars and delivery', bg: '#f7f7f4', ink: '#16181d', brand: '#1f2f56', brandInk: '#ffffff', spark: '#ff8c42', sparkInk: '#2b1000' },
    ],
  },
  {
    name: 'Money and trust',
    note: 'Deep blues and greens with a gold or warm spark. For pages that must feel safe before they sell.',
    palettes: [
      { name: 'Private Bank', for: 'Wealth, accounting and premium advisory', bg: '#f7f6f2', ink: '#111a2c', brand: '#14284b', brandInk: '#ffffff', spark: '#d4a017', sparkInk: '#231800' },
      { name: 'Ledger Green', for: 'Bookkeeping, tax and invoicing tools', bg: '#f5f8f6', ink: '#10231c', brand: '#14532d', brandInk: '#ffffff', spark: '#f97316', sparkInk: '#2b0f00' },
      { name: 'Law Office', for: 'Legal services and formal consultancies', bg: '#f6f4f1', ink: '#1c1917', brand: '#6b1f2a', brandInk: '#ffffff', spark: '#2f6fde', sparkInk: '#ffffff' },
      { name: 'Fintech', for: 'Payment apps, wallets and money products for consumers', bg: '#f6f8ff', ink: '#0e1330', brand: '#3730a3', brandInk: '#ffffff', spark: '#34d399', sparkInk: '#022c22' },
      { name: 'Insurance', for: 'Insurance, pensions and comparison sites', bg: '#f4f8fb', ink: '#0f2233', brand: '#0e5a8a', brandInk: '#ffffff', spark: '#ffb703', sparkInk: '#2b1e00' },
    ],
  },
  {
    name: 'Playful and creative',
    note: 'Saturated pairs on a soft base. For products that should feel fun, young or handmade.',
    palettes: [
      { name: 'Crayon Box', for: 'Kids products, toys and family activities', bg: '#fffaf0', ink: '#1f1a3d', brand: '#5b21b6', brandInk: '#ffffff', spark: '#ffc233', sparkInk: '#2b1e00' },
      { name: 'Bubblegum', for: 'Beauty, nails and pop culture shops', bg: '#fff5f9', ink: '#3a1030', brand: '#a21caf', brandInk: '#ffffff', spark: '#22d3ee', sparkInk: '#062a30' },
      { name: 'Toy Shop', for: 'Games, hobby shops and learning apps for children', bg: '#f5fbff', ink: '#10243e', brand: '#0369a1', brandInk: '#ffffff', spark: '#f5b400', sparkInk: '#2b1e00' },
      { name: 'Sticker', for: 'Illustrators, makers and craft shops', bg: '#fffbeb', ink: '#27221a', brand: '#15803d', brandInk: '#ffffff', spark: '#ec4899', sparkInk: '#3b0a22' },
      { name: 'Arcade Day', for: 'Events, communities and creator tools', bg: '#f8f7ff', ink: '#1e1b4b', brand: '#4f46e5', brandInk: '#ffffff', spark: '#f97316', sparkInk: '#2b0f00' },
    ],
  },
  {
    name: 'Luxury and fashion',
    note: 'Dark neutrals, cream and metal tones, with lots of empty space. The product photo is the hero.',
    palettes: [
      { name: 'Black Tie', for: 'Watches, jewelry and premium goods', bg: '#121110', ink: '#ece7df', brand: '#7fb4cf', brandInk: '#06222e', spark: '#e2b659', sparkInk: '#2a1c00' },
      { name: 'Cream and Noir', for: 'Fashion labels and boutique hotels', bg: '#f5f0e6', ink: '#15130f', brand: '#3b2f5c', brandInk: '#ffffff', spark: '#c9971c', sparkInk: '#231800' },
      { name: 'Emerald Room', for: 'Cocktail bars, perfume and evening brands', bg: '#0e1512', ink: '#e9efe9', brand: '#5ec49a', brandInk: '#04261a', spark: '#f2a6c4', sparkInk: '#3b0a22' },
      { name: 'Rosewood', for: 'Weddings, florists and interior design', bg: '#f9f3f0', ink: '#2a1719', brand: '#7d2a45', brandInk: '#ffffff', spark: '#2f9e8f', sparkInk: '#001f1b' },
      { name: 'Marble', for: 'Architecture, galleries and high-end real estate', bg: '#f4f4f2', ink: '#18181b', brand: '#1e3a5f', brandInk: '#ffffff', spark: '#c79a2b', sparkInk: '#231800' },
    ],
  },
  {
    name: 'Bold and acid',
    note: 'High contrast and neon sparks. Loud on purpose. For streetwear, music, games and launches.',
    palettes: [
      { name: 'Hazard', for: 'Streetwear drops and limited releases', bg: '#111111', ink: '#f2f2f2', brand: '#9b85ff', brandInk: '#150a40', spark: '#e6ff00', sparkInk: '#232800' },
      { name: 'Rave', for: 'Music, festivals and night events', bg: '#0c0a14', ink: '#efeaff', brand: '#ff6fdc', brandInk: '#3b0530', spark: '#3dffb5', sparkInk: '#00301e' },
      { name: 'Skate Shop', for: 'Sports gear and youth brands on a light page', bg: '#f2f2ee', ink: '#111111', brand: '#2b2bd6', brandInk: '#ffffff', spark: '#ff7a00', sparkInk: '#2b1000' },
      { name: 'Cyber', for: 'Games, esports and crypto projects', bg: '#0a0f14', ink: '#dff6ff', brand: '#22d3ee', brandInk: '#062a30', spark: '#ff5fb0', sparkInk: '#33061d' },
      { name: 'Brutal', for: 'Brutalist portfolios and art projects: pure white, pure black', bg: '#ffffff', ink: '#000000', brand: '#0000ee', brandInk: '#ffffff', spark: '#00d26a', sparkInk: '#00260f' },
    ],
  },
  {
    name: 'Care and community',
    note: 'Friendly and clear. For clinics, schools, charities and local services.',
    palettes: [
      { name: 'Clinic', for: 'Doctors, dentists and health services', bg: '#f5fafc', ink: '#10242e', brand: '#0b6e99', brandInk: '#ffffff', spark: '#f6a609', sparkInk: '#2a1a00' },
      { name: 'Campus', for: 'Schools, courses and academies', bg: '#f8f6f1', ink: '#1b1f2a', brand: '#7a1f3d', brandInk: '#ffffff', spark: '#1fa37a', sparkInk: '#00231a' },
      { name: 'Charity', for: 'Nonprofits, fundraising and volunteer groups', bg: '#fff9f2', ink: '#24160f', brand: '#0f766e', brandInk: '#ffffff', spark: '#f97316', sparkInk: '#2b0f00' },
      { name: 'Workshop', for: 'Trades, repairs and local services', bg: '#f3f2ef', ink: '#1c1c1c', brand: '#23395d', brandInk: '#ffffff', spark: '#f4b400', sparkInk: '#2b1e00' },
      { name: 'Open House', for: 'Real estate agents and home services', bg: '#f6f5f1', ink: '#1d2420', brand: '#2f4f3e', brandInk: '#ffffff', spark: '#e07b1a', sparkInk: '#2b1000' },
    ],
  },
];
