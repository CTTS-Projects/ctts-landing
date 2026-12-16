// Every word on the site, in one place.

export const EMAIL = "official@cttsglobe.com";

/** A mailto link with a ready subject, so each call to action says where it came from. */
export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export const nav = [
  { label: "Solutions", href: "#solutions" },
  { label: "How we work", href: "#approach" },
  { label: "Who we serve", href: "#serve" },
  { label: "Roadmap", href: "#roadmap" },
];

export type PillarKey = "ai" | "sec" | "trade";

export const pillars: {
  key: PillarKey;
  name: string;
  short: string;
  lead: string;
  detail: string;
  points: string[];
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
    name: "Crypto and digital trading",
    short: "Trading",
    lead: "Actionable analytics for smarter decisions.",
    detail: "Data and analytics that make trading simpler and support informed financial decisions.",
    points: [
      "Real-time market analytics distilled into clear signals",
      "Risk-aware insight for smarter entry and exit decisions",
      "Tools built for retail investors and institutions alike",
    ],
    cta: "Talk to us about trading insight",
    note: "Our insights are for information and aren't financial advice.",
  },
];

export const approach = [
  { title: "Discover", body: "We map your workflows, your risks and what you want to achieve." },
  { title: "Design", body: "A tailored plan across AI, security and market insight, built around your goals." },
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
    name: "Retail investors",
    body: "Market insight in plain language, so you can act with more confidence and less noise.",
    points: ["Real-time signals", "Risk-aware insight", "Simple tools"],
  },
];

export const reach = {
  title: "Global reach, local insight",
  body: "We blend world-class technology with local insight, so what we build fits the markets and cultures you operate in. Demand for innovative technology is rising fast as digital adoption grows, and we're built to meet it.",
  points: ["Culturally tailored innovation", "Blending technology with local insight", "Headquartered on Victoria Island"],
};

export const vision =
  "Our vision goes beyond borders: to advance digital strength worldwide by nurturing talent, building sustainable systems and promoting secure digital trade.";

export const roadmap = [
  { label: "Market ready", value: 6, unit: "months", body: "To launch full operations." },
  { label: "SME clients", value: 2500, unit: "in year one", body: "Alongside 20,000 retail users." },
  { label: "Revenue", value: 1, unit: "billion by year two", body: "Our revenue milestone for year two." },
];

export const socials = [
  { label: "X", href: "https://x.com/cttshq" },
  { label: "Instagram", href: "https://www.instagram.com/cttshq/" },
  { label: "LinkedIn", href: "https://linkedin.com/cttshq" },
  { label: "GitHub", href: "https://github.com/cttshq" },
  { label: "Facebook", href: "https://facebook.com/cttshq" },
];
