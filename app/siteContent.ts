export const CONTACT_EMAIL = "christianmueth@muonmechatronics.com";

export type Product = {
  title: string;
  tagline: string;
  text: string;
  /** A request this product handles, shown in the hero's prompt bar. */
  prompt: string;
  href: string;
  image: string;
  /** The product's light: its node, card edge and glow. */
  color: string;
  /** Background of the artwork tile, matched to the artwork's own background. */
  tile: string;
};

export const products: Product[] = [
  {
    title: "Mate-E",
    tagline: "AI assistant for work",
    text: "Writes emails, documents, research and presentations, then plans the projects around them. Hand it off and get it back finished.",
    prompt: "Write a proposal from my meeting notes",
    href: "https://mate-e.com",
    image: "/brand/mate-e.webp",
    color: "#3aa0ff",
    tile: "#dcebff",
  },
  {
    title: "QuickStud-E",
    tagline: "AI study tools",
    text: "Turns what you need to learn into flashcards and study material, with a tutor for the parts that don’t stick.",
    prompt: "Make flashcards for my biology exam",
    href: "https://quickstud-e.com",
    image: "/brand/quickstud-e.webp",
    color: "#ffc041",
    tile: "#fff3d4",
  },
  {
    title: "SmartArts-E",
    tagline: "AI image studio",
    text: "Takes a concept or a reference and turns it into finished artwork.",
    prompt: "Design a poster for our spring launch",
    href: "https://smartarts-e.com",
    image: "/brand/smartarts-e.webp",
    color: "#b27bff",
    tile: "#ffffff",
  },
  {
    title: "SmartMove-E",
    tagline: "AI video studio",
    text: "Turns an idea into a script, a storyboard and a first video.",
    prompt: "Turn this idea into a short video",
    href: "https://smartmove-e.com",
    image: "/brand/smartmove-e.webp",
    color: "#38d9e8",
    tile: "#ffffff",
  },
  {
    title: "SingSong-E",
    tagline: "AI music studio",
    text: "Describe a song. Get lyrics, an arrangement and a draft to edit.",
    prompt: "Write a folk song about the first snow",
    href: "https://singsong-e.com",
    image: "/brand/singsong-e.webp",
    color: "#ff7f9f",
    tile: "#ffffff",
  },
  {
    title: "Currents-E",
    tagline: "AI budgeting",
    text: "Plan your cash flow, savings goals and spending, and ask about any of it.",
    prompt: "Can I afford a trip in March?",
    href: "https://currents-e.com",
    image: "/brand/currents-e.webp",
    color: "#35dca4",
    tile: "#ffffff",
  },
];

/** How we build, shown under About. */
export const principles = [
  {
    title: "The whole system",
    text: "We think like engineers about the whole machine: what goes in, how it is decided, and what comes out ready to use.",
  },
  {
    title: "Finished, not just a chat",
    text: "Each product ends in something you can keep: a document, a deck, flashcards, artwork, a video, a song or a budget.",
  },
  {
    title: "One family",
    text: "Six products share one way of working, so once you know one, the rest feel familiar.",
  },
] as const;

/** How the software works, in the three stages of any mechatronic system. */
export const loop = [
  {
    id: "sense",
    title: "Sense",
    text: "It takes in what you already have: a plain request, notes, files or a link.",
    built: ["React", "Next.js"],
  },
  {
    id: "decide",
    title: "Decide",
    text: "AI works out what you need and plans the steps to get there.",
    built: ["AI models", "Flask", "Spring"],
  },
  {
    id: "act",
    title: "Act",
    text: "You get something finished to use, edit and keep.",
    built: ["PostgreSQL", "Stripe", "Vercel"],
  },
] as const;
