/*
  PROJECTS — edit this list to fill the Selected Work grid (one across).

  id     : short slug, used for links (#work-<id>)
  title  : project name
  tags   : disciplines, e.g. ["Branding", "Website Design"] (also build the filter list)
  summary: one line under the title (optional)
  image  : cover image, e.g. "assets/work/night-owl.jpg" ("" shows a blank slot)
  video  : optional looping cover video, e.g. "assets/work/night-owl.mp4"
  ratio  : cover aspect ratio, e.g. "16 / 9" or "4 / 5"
  mark / markW : a logo laid over the cover; markW sizes a wide wordmark by width (a round seal sizes by height)
  link   : a full https:// address makes the card open that site in a new tab instead of a project page
  hideFromHome : true keeps a project off the home grid and Prev / Next (it still shows on the Work page)

  To add a project: copy a block, change the fields, drop the image in assets/work/.

  ---------------------------------------------------------------------------
  PROJECT PROFILE (/project?p=<id>) — all optional; blanks show placeholders
  ---------------------------------------------------------------------------
  tagline : line after the title, e.g. "A new vision for late-night dining."
  client  : client name (defaults to title)
  year    : e.g. "2026"
  hero    : { image: "...", video: "...", ratio: "16 / 9" }  (defaults to cover image)
  overview: ["Paragraph one.", "Paragraph two."]
  team    : [{ role: "Photography", name: "Jane Doe" }, ...]
  blocks  : the story, top to bottom. Mix and repeat any of these:

    { type: "full", image: "...", ratio: "16 / 9", title: "Caption line.", label: "Color Palette" }
    { type: "split", layout: "wide-left" | "wide-right" | "", items: [{ image }, { image }], title, label }
    { type: "grid", columns: 3, ratio: "1 / 1", items: [{ image }, ...], title, label }
    { type: "carousel", ratio: "16 / 9", items: [{ image }, ...], title, label }
    { type: "statement", text: "Big centered question or idea?", more: "Read More text." }
    { type: "text", heading: "Approach", paragraphs: ["...", "..."] }

  Any item can use video: "assets/work/clip.mp4" instead of image.
  Case "image" blocks take narrow: "74%" for a board that sits inside the Figma frame's margins.
  { type: "bottle", image: "photo.jpg", items: ["flavour-1.png", ...] } lays the bottle over the
  photo and blinks through the flavours (each PNG is the whole bottle, same size and place).
  GRECK blocks (all sized off the 1920 Figma frame):
    { type: "phones", items: [[file, page height at 390 wide], ...], dots } row of phones that drifts and
      can be dragged sideways; each page scrolls inside its phone
    { type: "ticker", words: ["Word", ...], dots: "path/greck-dot-" } strip of words and painted dots (-1.svg to -6.svg)
    { type: "tags", bg, w, h, items: [[file, x, y, width], ...] } hang tags that drop onto a pile in view
    { type: "note", label, body, foot } small mono label beside a paragraph
    { type: "site", w, h, items: [[file, page height at w wide], ...] } desktop window playing through the pages
  bleed and tags take hi: [1x width, @2x width] to serve the @2x file on big screens.
  { type: "youtube", id: "xtq1-fgcs94" } embeds that YouTube video, playing muted on arrival.
    crop: "4 / 3" trims black side bars baked into the video (YouTube's controls are then
    hidden, and a Sound on / off button takes their place).
  location adds a Location line after Client.
  bg sets the page colour.
  Leave blocks out to see the full layout as blank slots.

  EXAMPLE
  {
    id: "night-owl", title: "Night Owl", tags: ["Branding", "Website Design"],
    image: "assets/work/night-owl/cover.jpg",
    tagline: "A moody, elevated identity for late-night dining.",
    year: "2025",
    blocks: [
      { type: "statement", text: "How do you bottle late-night energy?", more: "..." },
      { type: "full", image: "assets/work/night-owl/01.jpg", title: "The mark.", label: "Logo" },
      { type: "split", items: [{ image: "assets/work/night-owl/02.jpg" }, { image: "assets/work/night-owl/03.jpg" }] }
    ],
    overview: ["..."],
    team: [{ role: "Photography", name: "..." }]
  }
*/
/*
  CATEGORIES — the filter on the Work page, in order: button name, then the project tags
  that count as that category. A new tag needs adding here to be filterable; a category
  with no projects is hidden.
*/
window.CATEGORIES = {
  "Branding": ["Branding", "Product Design"],
  "Website": ["Website", "Web Design", "Website Design", "Development", "Shopify", "E-commerce", "App Design"],
  "Production": ["Photography", "Video Production", "Direction", "Cinematography", "Set Design"],
  "Social": ["Social Media"],
  "Marketing": ["Marketing", "Marketing Collateral"],
  "Strategy": ["Strategy", "Positioning", "UX & Strategy"]
};

window.PROJECTS = [
  {
    id: "sincerely-yas", title: "Sincerely YAS", tags: ["Web Design", "Development", "Shopify"],
    summary: "Made to be shared.",
    image: "assets/work/yas/01.jpg", ratio: "1800 / 1200",
    tagline: "Made to be shared.",
    client: "Sincerely YAS",
    year: "2026",
    // Same layout as the Sincerely YAS case on brookerogersdesign.com, but square corners
    layout: "case", hero: false, square: true,
    blocks: [
      { type: "image", image: "assets/work/yas/01.jpg" },
      { type: "lead", lead: "SINCERELY YAS", text: "is a brand built around the table — the round of drinks, the plate in the middle, the people leaning in. The site had to feel like being invited rather than sold to." },
      { type: "red", video: "assets/work/yas/homepage.mp4", poster: "assets/work/yas/poster.jpg" },
      { type: "lead", lead: "DESIGNED AND BUILT", text: "end to end on Shopify — custom coded rather than themed, so every section behaves the way it was drawn instead of the way a template allows." },
      { type: "image", image: "assets/work/yas/02.jpg" },
      { type: "pair", items: ["assets/work/yas/03.jpg", "assets/work/yas/04.jpg"] },
      { type: "red", image: "assets/work/yas/05.jpg" },
      { type: "lead", lead: "THE PRODUCT PAGES", text: "carry the same warmth as the photography — generous imagery, a clear path to checkout, and a layout that holds up whether there are three products or thirty." },
      { type: "trio", items: ["assets/work/yas/06.jpg", "assets/work/yas/07.jpg", "assets/work/yas/08.jpg"] }
    ]
  },
  {
    id: "pap", title: "Premier Asset Partners",
    tags: ["Branding", "Strategy", "Social Media", "Website Design", "Marketing Collateral"],
    summary: "Beyond the transaction.",
    video: "assets/work/pap/hero.mp4", image: "assets/work/pap/poster.jpg", mark: "assets/work/pap/seal.svg", ratio: "1600 / 844",
    tagline: "Beyond the transaction.",
    client: "Premier Asset Partners, Lake Mary, FL",
    year: "2026",
    // Same layout as the PAP case on brookerogersdesign.com, but square corners
    layout: "case", hero: false, square: true,
    blocks: [
      { type: "clip", video: "assets/work/pap/hero.mp4", poster: "assets/work/pap/poster.jpg", mark: "assets/work/pap/seal.svg", ratio: "1929 / 1187", markW: "28.8%" },
      { type: "image", image: "assets/work/pap/mark.jpg" },
      { type: "bleed", image: "assets/work/pap/stationery.jpg" },
      { type: "slide", dur: "64s", items: ["assets/work/pap/post-1.jpg", "assets/work/pap/post-2.jpg", "assets/work/pap/post-3.jpg", "assets/work/pap/post-4.jpg", "assets/work/pap/post-5.jpg", "assets/work/pap/post-6.jpg"] },
      { type: "image", image: "assets/work/pap/logoband.jpg" },
      { type: "bleed", image: "assets/work/pap/brochure.jpg" },
      { type: "bleed", image: "assets/work/pap/merch.jpg" },
      { type: "patterns", each: 2.2, ratio: "565.34 / 443.5", items: ["assets/work/pap/pattern-1.jpg", "assets/work/pap/pattern-2.jpg", "assets/work/pap/pattern-3.jpg", "assets/work/pap/pattern-4.jpg", "assets/work/pap/pattern-5.jpg", "assets/work/pap/pattern-6.jpg"] },
      { type: "bleed", image: "assets/work/pap/skyline.jpg" },
      { type: "image", image: "assets/work/pap/cards.jpg" },
      { type: "image", image: "assets/work/pap/closing.jpg" }
    ]
  },
  {
    id: "madrun", title: "MADRUN", tags: ["Product Design", "Photography"],
    summary: "Built for the mile after.",
    image: "assets/work/madrun/cover.jpg", ratio: "2200 / 1160",
    tagline: "Built for the mile after.",
    client: "MADRUN, muscle cooling gel",
    year: "2023",
    // Same layout as the MADRUN case on brookerogersdesign.com, but square corners
    layout: "case", hero: false, square: true,
    blocks: [
      { type: "bleed", image: "assets/work/madrun/01.jpg" },
      { type: "lead", lead: "MADRUN", text: "turns recovery into part of the performance. A high-impact identity designed to stand out in the gym, on the shelf, and everywhere in between." },
      { type: "image", image: "assets/work/madrun/02.jpg?v=2" },
      { type: "pair", items: ["assets/work/madrun/03.jpg", "assets/work/madrun/04.jpg"] },
      { type: "image", image: "assets/work/madrun/05.jpg" },
      { type: "trio", items: ["assets/work/madrun/06.jpg", "assets/work/madrun/07.jpg", "assets/work/madrun/08.jpg"] },
      { type: "motion", video: "assets/work/madrun/motion.mp4", line: "made for the miles", lineArt: "assets/work/madrun/line.svg", mark: "assets/work/madrun/oval.png" },
      { type: "pack",
        heading: "a cooling botanical formula made with:",
        label: "assets/work/madrun/label.jpg",
        head: "assets/work/madrun/botanical-head.svg",
        bottle: "assets/work/madrun/bottle.jpg",
        notes: [
          { t: "peppermint + eucalyptus",         x: "0%",     y: "18.07%", w: "37.44%", r: "-5.87deg" },
          { t: "arnica flower",                   x: "45.81%", y: "15.50%", w: "21.82%", r: "4.62deg" },
          { t: "menthol + camphor",               x: "70.14%", y: "11.85%", w: "30.64%", r: "5.77deg" },
          { t: "aloe vera",                       x: "3.30%",  y: "82.79%", w: "14.28%", r: "-3.22deg" },
          { t: "turmeric + neem",                 x: "25.40%", y: "81.82%", w: "26.01%", r: "13.96deg" },
          { t: "botanical + essential oil blend", x: "53.89%", y: "84.90%", w: "46.11%", r: "-0.38deg" }
        ] }
    ],
    overview: ["MADRUN turns recovery into part of the performance. A high-impact identity designed to stand out in the gym, on the shelf, and everywhere in between."]
  },
  {
    id: "greck", title: "GRECK", tags: ["E-commerce", "Marketing"],
    summary: "One of one, every time.",
    image: "assets/work/greck/greck-cover.jpg", ratio: "1800 / 1012",
    tagline: "One of one, every time.",
    client: "GRECK",
    year: "2026",
    // Same layout as the GRECK case on brookerogersdesign.com, on the GRECK site's paper
    layout: "case", hero: false, square: true, bg: "#FBF9F5",
    blocks: [
      { type: "bleed", image: "assets/work/greck/greck-hero.jpg", hi: [1800, 2880] },
      { type: "phones", dots: "assets/work/greck/greck-dots.png", items: [
          ["assets/work/greck/greck-m1.jpg", 7765], ["assets/work/greck/greck-m2.jpg", 8308], ["assets/work/greck/greck-m3.jpg", 3167],
          ["assets/work/greck/greck-m4.jpg", 2695], ["assets/work/greck/greck-m5.jpg", 2455], ["assets/work/greck/greck-m6.jpg", 2635],
          ["assets/work/greck/greck-m7.jpg", 2662]] },
      { type: "bleed", image: "assets/work/greck/greck-card.jpg", hi: [1800, 2880] },
      { type: "ticker", words: ["Color", "Bugs", "Dots"], dots: "assets/work/greck/greck-dot-" },
      { type: "bleed", image: "assets/work/greck/greck-brown.jpg", hi: [1800, 2880] },
      { type: "bleed", image: "assets/work/greck/greck-shop.jpg", hi: [1800, 2880] },
      { type: "tags", bg: "assets/work/greck/greck-collage-bg.jpg", hi: [1800, 2880], w: 1920, h: 1340, items: [
          ["assets/work/greck/greck-tag1.png", 341.95, 349.42, 365.63], ["assets/work/greck/greck-tag2.png", 447.43, 655, 358.66],
          ["assets/work/greck/greck-tag3.png", 515.74, 0, 350.05], ["assets/work/greck/greck-tag4.png", 127.67, 77.35, 340.2],
          ["assets/work/greck/greck-tag5.png", 93, 695.12, 371.53]] },
      { type: "note", label: "Her practice", body: "Her practice is rooted in instinct. Some ideas begin with a single mark, others with a memory, a color, or a character waiting to come to life. What follows is an exploration of the familiar made unfamiliar, where imperfections are welcomed and no two pieces tell quite the same story.", foot: "A little playful. A little peculiar. Entirely GRECK." },
      { type: "bleed", image: "assets/work/greck/greck-bag.jpg", hi: [1800, 2880] },
      { type: "site", w: 1440, h: 1081, items: [
          ["assets/work/greck/greck-web1.jpg", 7748], ["assets/work/greck/greck-web2.jpg", 2891], ["assets/work/greck/greck-web3.jpg", 4820],
          ["assets/work/greck/greck-web4.jpg", 7647], ["assets/work/greck/greck-web5.jpg", 1963]] },
      { type: "bleed", image: "assets/work/greck/greck-pattern.jpg", hi: [1800, 2880] }
    ]
  },
  {
    id: "blank", title: "BLANK", tags: ["Branding", "Positioning", "Web Design"],
    summary: "The art of looking effortless.",
    image: "assets/work/blank/cover.jpg", ratio: "2880 / 1621",
    tagline: "The art of looking effortless.",
    client: "BLANK, hair studio, 421 S Washington St.",
    year: "2026",
    // Same layout as the BLANK case on brookerogersdesign.com, but square corners
    layout: "case", hero: false, square: true,
    blocks: [
      { type: "bleed", image: "assets/work/blank/01.jpg" },
      { type: "lead", lead: "BLANK", text: "is a hair studio built on a premise that runs against everything salon branding usually does — the most considered work is the work you never notice. Positioning, identity and site were built together so the restraint reads as intent rather than absence." },
      { type: "panel", image: "assets/work/blank/02.jpg", bg: "#D9D7CE" },
      { type: "lead", lead: "THE MARK", text: "mirrors its own K. Set as BLA / NK across two lines, the reversed letter reads as a flaw until you see it twice — then it reads as a signature. The BK monogram and star carry it down to stamp scale." },
      { type: "panel", image: "assets/work/blank/03.jpg", bg: "#251406" },
      { type: "image", image: "assets/work/blank/04.jpg" },
      { type: "trio", items: ["assets/work/blank/05.jpg", "assets/work/blank/06.jpg", "assets/work/blank/07.jpg"] },
      { type: "image", image: "assets/work/blank/08.jpg" },
      { type: "image", image: "assets/work/blank/09.jpg" },
      { type: "swatches", items: [
        { name: "Bone",    hex: "#F1EDEC", cmyk: "0 2 2 5",    ref: "assets/work/blank/ref-bone.jpg" },
        { name: "Sand",    hex: "#C7B79D", cmyk: "0 8 21 22",  ref: "assets/work/blank/ref-sand.jpg" },
        { name: "Oxblood", hex: "#4B2317", cmyk: "0 53 69 71", ref: "assets/work/blank/ref-oxblood.jpg" },
        { name: "Ink",     hex: "#261406", cmyk: "0 47 84 85", ref: "assets/work/blank/ref-ink.jpg" }
      ] },
      { type: "image", image: "assets/work/blank/stories.jpg" }
    ]
  },
  {
    id: "dazzling-doggie-duvet", title: "Dazzling Doggie Duvet", tags: ["Branding", "Website Design"],
    summary: "Handmade with love, tested by paws.",
    image: "assets/work/dazzling-doggie-duvet/hero.jpg?v=2", ratio: "2400 / 1363",
    tagline: "Handmade with love, tested by paws.",
    client: "Dazzling Doggie Duvet, Tampa, FL",
    year: "2025",
    // Cut from the "Dazzling Doggie Duvet" frame (node 1-405) in the Brooke's Portfolio Figma file.
    // Side-by-side pieces sit on the page colour (#f7f7f7) instead of Figma's white.
    layout: "case", hero: false, square: true,
    blocks: [
      { type: "bleed", image: "assets/work/dazzling-doggie-duvet/hero.jpg?v=2" },
      { type: "image", image: "assets/work/dazzling-doggie-duvet/02-logos.jpg" },
      { type: "image", image: "assets/work/dazzling-doggie-duvet/03-studio.jpg?v=2" },
      { type: "bleed", image: "assets/work/dazzling-doggie-duvet/04-sign.jpg?v=2" },
      { type: "bleed", image: "assets/work/dazzling-doggie-duvet/05-social.jpg?v=2" },
      { type: "bleed", image: "assets/work/dazzling-doggie-duvet/06-tagline.jpg?v=2" },
      { type: "image", image: "assets/work/dazzling-doggie-duvet/07-website.jpg" },
      { type: "bleed", image: "assets/work/dazzling-doggie-duvet/08-pillow.jpg?v=2" },
      { type: "image", image: "assets/work/dazzling-doggie-duvet/09-cards.jpg?v=2" },
      { type: "bleed", image: "assets/work/dazzling-doggie-duvet/10-trio.jpg?v=2" },
      { type: "bleed", image: "assets/work/dazzling-doggie-duvet/11-closing.jpg" }
    ]
  },
  {
    id: "hot-kini", title: "Hot Kini", tags: ["Branding", "Marketing", "Website", "Social Media"],
    summary: "Bring the heat.",
    video: "assets/work/hot-kini/cover.mp4", image: "assets/work/hot-kini/poster.jpg", mark: "assets/work/hot-kini/logo.png", markW: "72%", ratio: "1520 / 856",
    tagline: "Bring the heat.",
    client: "Hot Kini",
    year: "2025",
    // Same layout as the Hot Kini case on brookerogersdesign.com (Figma 1-436), square corners
    layout: "case", hero: false, square: true,
    blocks: [
      { type: "clip", video: "assets/work/hot-kini/cover.mp4", poster: "assets/work/hot-kini/poster.jpg", mark: "assets/work/hot-kini/logo.png", ratio: "1684 / 947", markW: "73.9%" },
      { type: "lead", lead: "HOT KINI", text: "is a hot sauce company and bikini line built on personality rather than heat scales. Summer Flame, Cowgirl Heat and Golden Heat each get their own colorway inside one label architecture." },
      { type: "bottle", image: "assets/work/hot-kini/surf.jpg", items: ["assets/work/hot-kini/label-cowgirl.png", "assets/work/hot-kini/label-golden.png", "assets/work/hot-kini/label-summer.png"] },
      { type: "image", image: "assets/work/hot-kini/grid-v2.jpg", narrow: "74%" },
      { type: "image", image: "assets/work/hot-kini/landing.jpg", narrow: "92%" },
      { type: "image", image: "assets/work/hot-kini/stories.jpg" },
      { type: "bleed", image: "assets/work/hot-kini/pattern.jpg" },
      { type: "bleed", image: "assets/work/hot-kini/band.jpg" },
      { type: "image", image: "assets/work/hot-kini/closeup.jpg" },
      { type: "bleed", image: "assets/work/hot-kini/calienton.jpg" }
    ]
  },
  {
    id: "good-days", title: "good days", tags: ["Branding", "App Design", "UX & Strategy"],
    summary: "Every good day, in one place.",
    image: "assets/work/good-days/hero.jpg", ratio: "2400 / 1880",
    tagline: "Every good day, in one place.",
    client: "good days, personal health tracker",
    year: "2026",
    // Built from the "Good Days" frame in the Website Figma file, cut into its sections.
    // Not on the home grid; on the Work page and opened from the Brand & Design panel in Capabilities.
    hideFromHome: true,
    layout: "case", hero: false, square: true,
    blocks: [
      { type: "bleed", image: "assets/work/good-days/hero.jpg" },
      { type: "image", image: "assets/work/good-days/02-app.jpg" },
      { type: "bleed", image: "assets/work/good-days/03-trail.jpg" },
      { type: "image", image: "assets/work/good-days/04-grid.jpg" },
      { type: "bleed", image: "assets/work/good-days/05-screens.jpg" },
      { type: "image", image: "assets/work/good-days/06-merch.jpg?v=2" }
    ]
  },
  {
    id: "uncensored-health", title: "[UN]CENSORED Health", tags: ["Branding", "Website Design"],
    summary: "Your no-BS coach is here.",
    image: "assets/work/uncensored-health/hero.jpg", ratio: "1831 / 980",
    tagline: "Built for the one that doesn't half-ass it.",
    client: "[UN]CENSORED HEALTH",
    year: "2026",
    // Cut from the "[Un] Cnesored Health -2" frame (node 4-343) in the Website Figma file, on its white.
    // Left out: the closing logo (misspelled in Figma) and an empty black sticker.
    hideFromHome: true,
    layout: "case", hero: false, square: true, bg: "#FFFFFF",
    blocks: [
      { type: "image", image: "assets/work/uncensored-health/hero.jpg" },
      { type: "image", image: "assets/work/uncensored-health/02-headline.jpg" },
      { type: "image", image: "assets/work/uncensored-health/03-website.jpg" },
      { type: "image", image: "assets/work/uncensored-health/04-coach.jpg" },
      { type: "image", image: "assets/work/uncensored-health/05-colours.jpg" },
      { type: "image", image: "assets/work/uncensored-health/06-photos.jpg" },
      { type: "image", image: "assets/work/uncensored-health/07-closing.jpg" }
    ]
  },
  {
    // Just the music video: the YouTube embed starts on its own (muted; browsers block sound until a click)
    id: "nic-howell-dont", title: "Nic Howell", tags: ["Direction", "Cinematography", "Video Production", "Set Design"],
    summary: "Don't (Official Music Video).",
    image: "assets/work/nic-howell-dont/cover.webp", ratio: "1550 / 1160",
    tagline: "Don't (Official Music Video).",
    client: "Nic Howell",
    location: "Clermont, FL",
    year: "2020",
    team: [{ role: "Shot, Directed, Produced, Set Design", name: "Howell'n" }],
    hideFromHome: true,
    layout: "case", hero: false, square: true,
    blocks: [
      { type: "youtube", id: "xtq1-fgcs94", crop: "4 / 3" }
    ]
  },
  {
    // No case page yet: the card opens the live site
    id: "biomefit", title: "Biomefit", tags: ["Website Design", "Social Media", "Photography"],
    summary: "Strength studio, Water Street, Tampa.",
    image: "assets/services/social-content.jpg", ratio: "16 / 9",
    link: "https://www.mybiomefit.com/",
    hideFromHome: true
  }
];

/*
  STUDIO — the full-screen "Our Studio" panels (home + studio page).
  Each item gets its own background as you scroll; its name lights up in the list.
  image : background, e.g. "assets/studio/editorial.jpg" ("" shows a dark blank panel)
  link  : optional, e.g. "/project?p=night-owl" (shows "See project")
*/
window.STUDIO = [
  {
    title: "Visual Storytelling",
    text: "Live performance and campaign photography with a cinematic approach, focused on movement, light, and crowd connection.",
    image: "",
    link: ""
  },
  {
    title: "Marketing Positioning",
    text: "More than campaigns and calendars: building a brand people instantly recognize and genuinely connect with.",
    image: "",
    link: ""
  },
  {
    title: "Editorial Design",
    text: "Packaging, editorial layouts, and collector books, including a 300+ page book for Vintage Vault and Field of Memories.",
    image: "",
    link: ""
  },
  {
    title: "Social Media Management",
    text: "Strategy, content planning, analytics, and custom branded systems. Nothing templated, expected, or one-size-fits-all.",
    image: "",
    link: ""
  }
];

/*
  CAPABILITIES — the full-screen "Capabilities" (Services) panels on the home page.
  image : background, e.g. "assets/services/branding.jpg" ("" shows a dark blank panel)
  video : optional muted clip that loops behind the panel (image is its poster); mobileVideo is the phone cut
  mobileImage : optional portrait version used on phones (768px wide and under)
  link  : optional, e.g. "/project?p=good-days" — clicking the panel opens it (a full https:// address opens in a new tab)
  hover : optional round badge that follows the mouse over the panel (desktop only), e.g. "assets/services/hover/bbz.jpg"
  shade : optional, true darkens the photo more so white text reads on bright images
  items : shown as the small line at the bottom of each panel
*/
/*
  BOOKING — the "Reserve your spot" pill at the top of every page. `link` is where it
  goes (opens in a new tab; leave it out to go to the contact form). Change `note` each
  month; set show: false to hide it.
*/
window.BOOKING = { show: true, title: "Reserve your spot", note: "3 slots left for January", link: "http://start-howelln.info/" };

window.CAPABILITIES = [
  {
    title: "Brand & Design",
    image: "assets/services/brand-design-good-days.jpg",
    mobileImage: "assets/services/brand-design-good-days-mobile.jpg",
    link: "/project?p=good-days",
    hover: "assets/services/hover/good-days.jpg",
    items: ["Brand Identity & Logo", "Brand Kit Revamps", "Typography & Visual Systems", "Campaign Visual Rollouts", "Ad Creative", "Social Graphic Design"]
  },
  {
    title: "Digital & Web",
    image: "assets/services/digital-web.jpg",
    mobileImage: "assets/services/digital-web-mobile.jpg",
    link: "https://uncensored-health.com/",
    hover: "assets/services/hover/uncensored.jpg",
    items: ["Custom Website Design", "Landing Pages", "UX/UI & Site Architecture", "E-Commerce", "CMS Setup", "SEO-Ready Builds"]
  },
  {
    title: "Strategy",
    image: "assets/services/strategy.jpg",
    mobileImage: "assets/services/strategy-mobile.jpg",
    link: "/project?p=dazzling-doggie-duvet",
    hover: "assets/services/hover/dazzling-doggie-duvet.jpg",
    shade: true,
    items: ["Brand Positioning & Voice", "Audience Mapping", "Content Pillars", "Platform Strategy", "Campaign Planning", "KPI Mapping"]
  },
  {
    title: "Social & Content",
    image: "assets/services/social-content.jpg",
    mobileImage: "assets/services/social-content-mobile.jpg",
    link: "https://www.mybiomefit.com/",
    hover: "assets/services/hover/bbz.jpg",
    items: ["Content Systems", "Recurring Content Shoots", "Video Scripting", "Short-Form Editing", "Trend-Aware Direction", "Batch Production"]
  },
  {
    title: "Marketing",
    image: "assets/services/marketing.jpg",
    mobileImage: "assets/services/marketing-mobile.jpg",
    link: "https://fieldofmemoriesbook.com/",
    hover: "assets/services/hover/vintage-vault.jpg",
    items: ["Social Media Management", "Content Calendars", "Strategic Copywriting", "Community Engagement", "Email & Funnels", "Launch Execution"]
  },
  {
    title: "Production",
    image: "assets/work/reel-poster.jpg",
    video: "assets/work/reel-1080.mp4",
    mobileVideo: "assets/work/reel-720.mp4",
    items: ["Commercials & Branded Ads", "Vertical Content", "Music Videos", "Brand Story Films", "Photography", "Drone Footage"]
  }
];
