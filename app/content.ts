// Every word on the site, in one place.

export const EMAIL = "official@cttsglobe.com";

/** A mailto link with a ready subject, so each call to action says where it came from. */
export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export const nav = [
  { label: "Solutions", href: "#solutions" },
  { label: "How we work", href: "#approach" },
  { label: "Work", href: "#work" },
  { label: "Who we serve", href: "#serve" },
];

export type PillarKey = "ai" | "sec" | "trade";

export const pillars: {
  key: PillarKey;
  name: string;
  short: string;
  lead: string;
  detail: string;
  points: string[];
  /** Markets a discipline covers, shown as chips. */
  markets?: string[];
  cta: string;
  note?: string;
}[] = [
  {
    key: "ai",
    name: "AI technologies",
    short: "AI",
    lead: "Creative AI tools for problem solving and innovation.",
    detail: "Smart tools that help your business analyse, automate and innovate faster than ever.",
    points: [
      "Custom AI models tuned to your workflows and data",
      "Intelligent automation that removes repetitive manual work",
      "Predictive analytics for faster, more confident decisions",
    ],
    cta: "Talk to us about AI",
  },
  {
    key: "sec",
    name: "Cybersecurity",
    short: "Security",
    lead: "Adaptive systems that keep you safe.",
    detail: "Protection frameworks tailored to individuals, startups and enterprises.",
    points: [
      "Continuous threat monitoring and rapid incident response",
      "Security frameworks that scale from startup to enterprise",
      "Protection for every digital asset, endpoint and transaction",
    ],
    cta: "Talk to us about security",
  },
  {
    key: "trade",
    name: "Trading systems",
    short: "Trading",
    lead: "Automated trading and market analytics across crypto, stocks and forex.",
    detail: "Automated strategies and market analytics across crypto, stocks and forex, with risk controls built in from the start.",
    points: [
      "Automated forex strategies (Expert Advisors) for MetaTrader, tested on historical data before they trade",
      "Stock and crypto analytics: screeners, alerts and real-time signals",
      "Risk controls built in: position sizing, drawdown limits and a kill switch",
    ],
    markets: ["Forex EAs", "Stocks", "Crypto"],
    cta: "Talk to us about trading systems",
    note: "Trading carries risk. Our tools and insights aren't financial advice.",
  },
];

export const approach = [
  { title: "Discover", body: "We map your workflows, your risks and what you want to achieve." },
  { title: "Design", body: "A tailored plan across AI, security and trading, built around your goals." },
  { title: "Deploy", body: "We build, integrate with the systems you already run, and train your team." },
  { title: "Protect and improve", body: "We monitor, measure and refine, so the results keep compounding." },
];

export const audiences = [
  {
    name: "SMEs",
    body: "Automation that frees your team and protection you'd otherwise need a whole department for.",
    points: ["Workflow automation", "Managed security", "Clear reporting"],
  },
  {
    name: "Fintechs",
    body: "Security frameworks and analytics that scale with your users and keep pace with regulation.",
    points: ["Threat monitoring", "Transaction protection", "Data analytics"],
  },
  {
    name: "Traders and investors",
    body: "Automated strategies and market insight across forex, stocks and crypto, with the risk controls set by you.",
    points: ["Forex EAs", "Stock screeners", "Risk controls"],
  },
];

export const reach = {
  title: "Global reach, local insight",
  body: "We blend world-class technology with local insight, so what we build fits the markets and cultures you operate in. Demand for innovative technology is rising fast as digital adoption grows, and we're built to meet it.",
  points: ["Culturally tailored innovation", "Blending technology with local insight", "Headquartered on Victoria Island"],
};

export const vision =
  "Our vision goes beyond borders: to advance digital strength worldwide by nurturing talent, building sustainable systems and promoting secure digital trade.";

/** Products our team has designed, built and launched. Screenshots are of each live site's home page. */
export const work = [
  {
    name: "CheckTag",
    url: "https://checktag.io",
    domain: "checktag.io",
    kind: "Consumer app · AI",
    body: "Scan any product to see what's inside, what it means for you and how it rates, and earn rewards as you go. On iOS, Android and the web.",
    tags: ["Mobile apps", "AI", "Rewards"],
    shot: "/work/checktag-io.webp",
    phone: "/work/checktag-io-m.webp",
  },
  {
    name: "Merismos",
    url: "https://merismos.io",
    domain: "merismos.io",
    kind: "Marketing AI · SaaS",
    body: "Reads your website, customers and ads, then tells you the one thing to do next. Nothing changes until you say yes.",
    tags: ["AI", "SaaS", "Ad platform integrations"],
    shot: "/work/merismos-io.webp",
    phone: "/work/merismos-io-m.webp",
  },
  {
    name: "The Imperial Charter",
    url: "https://theimperialcharter.com",
    domain: "theimperialcharter.com",
    kind: "Luxury travel",
    body: "Private cars, aircraft and yachts arranged around each client, with arrival planning, the fleet and journey tracking in one place.",
    tags: ["Booking platform", "Web"],
    shot: "/work/theimperialcharter-com.webp",
    phone: "/work/theimperialcharter-com-m.webp",
  },
  {
    name: "FoodSpace",
    url: "https://foodspace.cafe",
    domain: "foodspace.cafe",
    kind: "Hospitality",
    body: "A New York-style cafe with a full kitchen at its heart: menus, meals, memberships and table reservations, all online.",
    tags: ["Website", "Reservations"],
    shot: "/work/foodspace-cafe.webp",
    phone: "/work/foodspace-cafe-m.webp",
  },
];

/** The capabilities ticker under the hero. */
export const capabilities: { label: string; pillar: PillarKey }[] = [
  { label: "Custom AI models", pillar: "ai" },
  { label: "Workflow automation", pillar: "ai" },
  { label: "Predictive analytics", pillar: "ai" },
  { label: "Threat monitoring", pillar: "sec" },
  { label: "Incident response", pillar: "sec" },
  { label: "Endpoint protection", pillar: "sec" },
  { label: "Forex Expert Advisors", pillar: "trade" },
  { label: "Stock screeners", pillar: "trade" },
  { label: "Crypto analytics", pillar: "trade" },
  { label: "Risk controls", pillar: "trade" },
];

export const socials = [
  { label: "X", href: "https://x.com/cttshq" },
  { label: "Instagram", href: "https://www.instagram.com/cttshq/" },
  { label: "LinkedIn", href: "https://linkedin.com/cttshq" },
  { label: "GitHub", href: "https://github.com/cttshq" },
  { label: "Facebook", href: "https://facebook.com/cttshq" },
];
