// Article cards, following the client's listing format:
// image · category · title (opens the PDF) · excerpt + "…More" · Published On · Save / Print / Share X / Share Facebook / Save for Later.
// Add new investigations here. `pdf` is a path under /public (e.g. "/pdfs/blue-gold.pdf"); leave null until the file is supplied.

export type TocEntry = { level: 1 | 2 | 3; title: string };

export type Article = {
  slug: string;
  categoryNo: number;
  title: string;
  excerpt: string;
  published: string;
  image: string | null;
  pdf: string | null;
  toc?: TocEntry[];
};

export const articles: Article[] = [
  {
    slug: "recognizing-and-undoing-hyperreality",
    categoryNo: 1,
    title: "Recognizing and Undoing Hyperreality: Practical Poststructuralist Guides, Worksheets, and Toolkits",
    excerpt:
      "The Real-World Danger of Hyper-Reality - When media empires and political leaders begin believing their own manufactured hype, the risk of catastrophic miscalculation skyrockets.",
    published: "November 2026",
    image: null,
    pdf: null,
  },
  {
    slug: "the-history-of-colours",
    categoryNo: 1,
    title: "The History of Colours: Symbolic Meaning and Psychological Conditioning Through the Ages",
    excerpt:
      "Colour has served as a powerful non-verbal tool for authority, status, and communication throughout human history, evolving into a sophisticated instrument for political propaganda and hyperreality.",
    published: "November 2026",
    image: null,
    pdf: null,
  },
  {
    slug: "irrigation-agriculture-corporate-kill-switches",
    categoryNo: 5,
    title: "Irrigation, Agriculture, and Corporate Kill Switches in the Opaque Water Web",
    excerpt:
      "About Major Global Irrigation Technology Companies – Netafim and it’s Owner Orbia Advance Corporation and the Risk of Irrigation Kill Switches",
    published: "November 2026",
    image: "/images/blue-gold-fields.jpg",
    pdf: null,
    toc: [
      { level: 1, title: "About Major Global Irrigation Technology Companies – Netafim and it’s Owner Orbia Advance Corporation and the Risk of Irrigation Kill Switches" },
      { level: 2, title: "Regional Business Breakdown" },
      { level: 2, title: "How the Netafim Systems are Maintained and Controlled" },
      { level: 3, title: "1. Automated Control (Digital Farming)" },
      { level: 3, title: "2. The Maintenance & Operational Models" },
      { level: 3, title: "3. Global vs. Israeli Footprint" },
      { level: 2, title: "Global Market Share of Netafim" },
      { level: 2, title: "Why Netafim and Orbia Have Financial Problems" },
      { level: 2, title: "Netafim’s Integration with Local Weather Sensors" },
      { level: 2, title: "Netafim’s Irrigation-as-a-Service (IaaS) for Large-Scale Farms" },
      { level: 2, title: "Netafim and Rivulis Control About 50% of the Global Precision Micro-irrigation Market Combined" },
      { level: 1, title: "Who Owns Rivulis?" },
      { level: 1, title: "Who is Haoyu Wang?" },
      { level: 1, title: "Netafim vs. Rivulis: Software & Automation Comparison" },
      { level: 1, title: "The Threat of A Real Attack on Water Operational Technology (OT)" },
      { level: 2, title: "Hacking the Physical Computers that Move Valves, Rather than Just Stealing Data from Office PCs" },
      { level: 3, title: "Major Global Water Infrastructure Cyberattacks" },
      { level: 3, title: "Why Automated Water Systems Get Breached Globally" },
      { level: 2, title: "How the Hack Appears in Your Book (The “Kill Chain”)" },
      { level: 1, title: "The Global Fallout (What Happens Next)" },
      { level: 2, title: "Day 1 to 3: The “Analogue” Chaos" },
      { level: 2, title: "Week 1 to 2: High-Value Crop Failure" },
      { level: 2, title: "Month 1 and Beyond: Global Shockwaves" },
      { level: 2, title: "Narrative Tip for Your Story" },
      { level: 1, title: "U.S. Cybersecurity and Infrastructure Security Agency (CISA) and International Defense Agencies Actively Monitor Threats to Smart Agriculture" },
      { level: 2, title: "The Realistic Exploit: API and “Over-the-Air” Vulnerabilities" },
      { level: 2, title: "The Physical Devastation: The “Invisible” Weapon" },
      { level: 2, title: "The Geopolitical & Economic “Domino Effect”" },
      { level: 1, title: "Real-World Analysis: Regenerative Agriculture and the Water Crisis" },
      { level: 2, title: "The Myth of King Corn (The Aquifer Drain)" },
      { level: 2, title: "The Great California Almond Heist" },
      { level: 2, title: "The “Plant Healthier, Eat Healthier” Blueprint" },
      { level: 1, title: "A Powerful Statement" },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const articlesIn = (categoryNo: number) => articles.filter((a) => a.categoryNo === categoryNo);
