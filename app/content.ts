// Every word on the site, in one place.

export const EMAIL = "official@cttsglobe.com";

/** A mailto link with a ready subject, so each call to action says where it came from. */
export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export const nav = [
  { label: "Expertise", href: "#solutions" },
  { label: "How we work", href: "#approach" },
  { label: "Work", href: "#work" },
  { label: "Who we serve", href: "#serve" },
];

/** The three words of the line, each with its accent: cobalt, sky, coral. */
export type Tone = "tech" | "ai" | "fin";
export const tagline: { word: string; tone: Tone }[] = [
  { word: "Technology.", tone: "tech" },
  { word: "Artificial Intelligence.", tone: "ai" },
  { word: "Financial Innovation.", tone: "fin" },
];

export const hero = {
  title: "Making dreams and ideas a reality.",
  body: "CTTS is a technology, AI and financial innovation company. We build intelligent systems, digital infrastructure and new technologies that help businesses and industries grow.",
};

export const expertise = {
  title: "We build the systems that move businesses forward.",
  body: "We help startups establish and scale their operations, help established companies automate and optimise their processes, and build technology-driven solutions across diverse sectors.",
  sectors: ["Fintech", "Financial markets", "Trading", "Healthcare", "Enterprise"],
};

export type AreaKey = "ai" | "software" | "fintech" | "markets" | "enterprise" | "startups";

export const areas: {
  key: AreaKey;
  tone: Tone;
  name: string;
  /** The label on the step rail. */
  short: string;
  lead: string;
  points: string[];
  /** Markets an area covers, shown as chips. */
  markets?: string[];
  cta: string;
  note?: string;
}[] = [
  {
    key: "ai",
    tone: "ai",
    name: "Artificial intelligence",
    short: "AI",
    lead: "AI systems, intelligent agents, automation and enterprise AI applications.",
    points: [
      "AI systems and intelligent agents built around your data and workflows",
      "Automation that takes repetitive work off your team",
      "Enterprise AI applications that turn information into decisions",
    ],
    cta: "Talk to us about AI",
  },
  {
    key: "software",
    tone: "tech",
    name: "Technology and software",
    short: "Software",
    lead: "Custom software, digital platforms and the infrastructure a business runs on.",
    points: [
      "Custom software designed and built for how you work",
      "Digital platforms for the web and mobile",
      "Business infrastructure that holds up as you grow",
    ],
    cta: "Talk to us about software",
  },
  {
    key: "fintech",
    tone: "fin",
    name: "Fintech",
    short: "Fintech",
    lead: "Financial solutions, payment infrastructure and digital financial products.",
    points: [
      "Payment infrastructure built for reliability and scale",
      "Digital financial products, designed and launched end to end",
      "Financial solutions shaped around your customers",
    ],
    cta: "Talk to us about fintech",
  },
  {
    key: "markets",
    tone: "fin",
    name: "Financial markets and trading",
    short: "Markets",
    lead: "Technology-driven tools, intelligent trading systems, market analytics and financial automation.",
    points: [
      "Intelligent trading systems, including Expert Advisors for MetaTrader, tested on historical data first",
      "Market analytics across forex, stocks and crypto: screeners, alerts and signals",
      "Financial automation with risk controls built in: position sizing, drawdown limits and a kill switch",
    ],
    markets: ["Forex", "Stocks", "Crypto"],
    cta: "Talk to us about financial markets",
    note: "Trading carries risk. Our tools and insights aren't financial advice.",
  },
  {
    key: "enterprise",
    tone: "tech",
    name: "Business and enterprise solutions",
    short: "Enterprise",
    lead: "Streamlined operations, better efficiency and processes that scale sustainably.",
    points: [
      "Operations mapped and streamlined, end to end",
      "Process management tools your teams actually use",
      "Systems that let you scale without adding complexity",
    ],
    cta: "Talk to us about your operations",
  },
  {
    key: "startups",
    tone: "tech",
    name: "Startup development",
    short: "Startups",
    lead: "From an idea to a working product, an established business and the systems to grow it.",
    points: [
      "Ideas turned into functional, launch-ready products",
      "Help establishing the business around the product",
      "Systems for growth, built in from day one",
    ],
    cta: "Talk to us about your idea",
  },
];

export const approach = [
  { title: "Discover", body: "We map your idea or your operations, your risks and what you want to achieve." },
  { title: "Design", body: "A tailored plan across technology, AI and finance, built around your goals." },
  { title: "Deploy", body: "We build, integrate with the systems you already run, and train your team." },
  { title: "Improve", body: "We monitor, measure and refine, so the results keep compounding." },
];

export const audiences = {
  title: "Simplify the complex. Unlock what's next.",
  body: "We work with startups, SMEs, financial institutions, fintech companies and traders to simplify complex operations, unlock new opportunities, improve efficiency and accelerate growth.",
  list: [
    {
      name: "Startups",
      body: "From idea to a working product and a business that can scale.",
      points: ["Product development", "Business setup", "Systems for growth"],
    },
    {
      name: "SMEs",
      body: "Automation and software that free your team and grow with you.",
      points: ["Workflow automation", "Custom software", "Clear reporting"],
    },
    {
      name: "Financial institutions",
      body: "AI-driven systems that modernise operations and turn data into decisions.",
      points: ["Enterprise AI", "Process automation", "Analytics"],
    },
    {
      name: "Fintechs",
      body: "Payment infrastructure and financial products that scale with your users.",
      points: ["Payments", "Digital products", "Data"],
    },
    {
      name: "Traders",
      body: "Intelligent trading tools across forex, stocks and crypto, with the risk controls set by you.",
      points: ["Forex EAs", "Stock screeners", "Risk controls"],
    },
  ],
};

export const closing =
  "At CTTS, we turn ideas into intelligent systems, helping businesses move faster, operate smarter and scale with greater confidence and less risk.";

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
    name: "Bet Assistant",
    url: "https://betassistant.io",
    domain: "betassistant.io",
    kind: "Sports analytics · AI",
    body: "A quantitative engine that scans 55+ football leagues for mispriced odds and delivers its analysis inside Telegram, with a web dashboard alongside.",
    tags: ["AI", "Telegram bot", "Web dashboard"],
    shot: "/work/betassistant-io.webp",
    phone: "/work/betassistant-io-m.webp",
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

/** The ticker under the hero: what we build, across the six areas. */
export const capabilities: { label: string; area: AreaKey }[] = [
  { label: "Intelligent agents", area: "ai" },
  { label: "Enterprise AI", area: "ai" },
  { label: "Custom software", area: "software" },
  { label: "Digital platforms", area: "software" },
  { label: "Payment infrastructure", area: "fintech" },
  { label: "Digital financial products", area: "fintech" },
  { label: "Forex Expert Advisors", area: "markets" },
  { label: "Market analytics", area: "markets" },
  { label: "Process automation", area: "enterprise" },
  { label: "Operations at scale", area: "enterprise" },
  { label: "Idea to product", area: "startups" },
  { label: "Systems for growth", area: "startups" },
];

export const socials = [
  { label: "X", href: "https://x.com/cttshq" },
  { label: "Instagram", href: "https://www.instagram.com/cttshq/" },
  { label: "LinkedIn", href: "https://linkedin.com/cttshq" },
  { label: "GitHub", href: "https://github.com/cttshq" },
  { label: "Facebook", href: "https://facebook.com/cttshq" },
];
