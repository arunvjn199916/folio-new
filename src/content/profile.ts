// Every piece of copy on the site comes from these typed files.
// Rich text is modelled as segments so nothing is ever injected as raw HTML.

export type Segment = { text: string; bold?: boolean; highlight?: boolean };
/** Types rich text as Segment[] (so translations can replace it) while still checking it. */
const rich = (s: Segment[]) => s;
const richList = (s: Segment[][]) => s;

export type Profile = {
  name: string;
  firstName: string;
  role: string;
  tagline: string;
  location: string;
  availability: string;
  email: string;
  currently: { title: string; company: string };
  links: { linkedin: string; behance: string; resume: string; resumeIndia: string };
  spotifyEmbed: string;
};

export const profile: Profile = {
  name: "Arun Vijayan",
  firstName: "Arun",
  role: "AI-First Product Designer",
  tagline: "Enterprise SaaS · FinTech · Agentic & Conversational UX",
  location: "Chennai, India",
  availability: "Open to international relocation · Remote-ready",
  email: "arunvjn1999@gmail.com",
  currently: { title: "Executive UI/UX Designer", company: "Congruent Solutions" },
  links: {
    linkedin: "https://www.linkedin.com/in/arun-vijayan-7a103316b/",
    behance: "https://www.behance.net/arunvijayan6",
    // Two résumé versions, chosen explicitly (no location guessing): International is the default.
    resume: "/api/resume?v=international",
    resumeIndia: "/api/resume?v=india",
  },
  // Spotify album chosen for the Now Playing window.
  spotifyEmbed: "https://open.spotify.com/embed/album/4AGLzJHGevDOnuHsQ0gxO5?utm_source=generator&theme=0",
};

export const hero = {
  // Round 7 hero: one message (the headline), one line of proof, two actions.
  eyebrow: "Product designer · Chennai, India",
  status: "Available for full-time roles",
  // Headline lines; the first group is the claim, the second the builder twist.
  statements: [
    ["I design AI products", "people trust"],
    ["— and build them."],
  ],
  sub: "3+ years designing enterprise SaaS and FinTech products, 5+ in design overall. Today I design AI search and assistant workflows for US retirement platforms at Congruent Solutions — and prototype them in real code.",
  // Used by the portfolio assistant's knowledge base (lib/chat/knowledge.ts).
  bio: rich([
    { text: "AI-first product designer with 5+ years of experience, including 3+ years in enterprise SaaS and FinTech. I design AI-powered search, voice and agentic experiences for US retirement (401(k)) platforms — and use " },
    { text: "Claude and Cursor to go from research to validated prototypes faster", bold: true },
    { text: "." },
  ]),
  marquee: [
    "Agentic AI",
    "AI Search",
    "Conversational & Voice UX",
    "Human-in-the-Loop",
    "AI Trust & Explainability",
    "FinTech · 401(k)",
    "Enterprise SaaS",
    "Design Systems",
    "UX Research",
    "WCAG 2.2",
  ],
};

export const about = {
  greeting: "Engineer first. Designer by choice.",
  paragraphs: richList([
    [
      { text: "I'm Arun, an AI-first product designer in Chennai. At Congruent Solutions I design for enterprise US retirement (401(k)) platforms — turning legacy dashboards into " },
      { text: "AI workspaces", highlight: true },
      { text: " that participants, plan sponsors and administrators can act on with confidence." },
    ],
    [
      { text: "I started out as an application engineer on client-facing web apps, then retrained in design and technology. So my designs are " },
      { text: "built to ship", highlight: true },
      { text: ": I know what engineering needs, and I prototype in real code with Claude and Cursor to test ideas with users in days, not weeks." },
    ],
    [
      { text: "Before that I was a graphic designer, building brand systems for B2B clients — which is where my eye for detail comes from." },
    ],
    [
      { text: "Open to full-time roles worldwide", highlight: true },
      { text: " — on-site, hybrid or remote, wherever the hardest product problems are." },
    ],
  ]),
  workedWith: ["Congruent Solutions", "Euroland IR", "Embarckle", "Apexs Automation"],
};

// About page (round 7: intro + story, how I work, education & toolbox). Home uses homeTitle/hook/traits.
export const aboutPage = {
  eyebrow: "Arun Vijayan / About",
  title: "I'm Arun Vijayan.",
  line: "AI-first product designer from Chennai. I design products people understand — and I build the prototypes myself.",
  more: "Know more",
  // Home About strip: the career story in one line (it moved here from the hero), then traits.
  homeTitle: "Engineer turned designer.",
  hook: "I started out writing code, so I design what can actually be built — and prototype it myself.",
  traits: [
    { title: "Trained in both worlds", body: "B.Tech in Information Technology, then an advanced programme in design & technology." },
    { title: "Prototypes in real code", body: "Claude, Cursor and enough TypeScript to put working prototypes in front of users." },
    { title: "Knows the domain", body: "401(k) recordkeeping, investor relations, CRM and enterprise SaaS." },
  ],
  seeWork: "See my work",
  statement: {
    title: "A designer who speaks engineer.",
    body: [
      "I started out writing code — client web apps, specs that QA could test and engineers could build. Then I retrained in design and technology, and never looked back.",
      "That mix is my favourite tool. I can sit with users in the morning, map the system at noon and hand engineering a working prototype by evening.",
    ],
  },
  toolbox: { eyebrow: "Toolbox", title: "The tools on my desk." },
};

export const greetings = ["Hello", "வணக்கம்", "नमस्ते", "Hola", "Bonjour", "Ciao"];


export const contact = {
  lead: "Let's",
  verbs: ["design", "build", "ship"],
  line: "AI people trust.",
};
