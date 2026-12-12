// Content from the resume. Logos live in /public/images/stack.
// Lighthouse figures: desktop lab audit of the FxAlgoHub landing page.
export const metrics = [
  {
    value: 98,
    suffix: "/100",
    title: "Lighthouse performance",
    text: "FxAlgoHub landing page, with a perfect 100 for accessibility",
    tone: "lime",
  },
  {
    value: 0.9,
    decimals: 1,
    suffix: "s",
    title: "Largest Contentful Paint",
    text: "Hero on screen in under a second, with near-zero layout shift (CLS 0.001)",
    tone: "paper",
  },
  {
    value: 1.6,
    decimals: 1,
    suffix: "×",
    title: "Faster page loads",
    text: "Next.js 15 SSR and asset work at KarayDaar.com cut load time by 38%",
    tone: "dark",
  },
  {
    value: 1.3,
    decimals: 1,
    suffix: "×",
    title: "Quicker API responses",
    text: "MongoDB query and caching optimisation cut endpoint latency by 25%",
    tone: "dark",
  },
];

// Core Web Vitals thresholds ("good" per Google) and the SEO toolkit.
export const webVitals = [
  { name: "LCP", label: "Loading", target: "< 2.5s", best: "0.9s", fill: 0.92 },
  { name: "INP", label: "Interactivity", target: "< 200ms", fill: 0.86 },
  { name: "CLS", label: "Visual stability", target: "< 0.1", best: "0.001", fill: 0.98 },
];

export const seoPractices = [
  "SSR / SSG with the App Router",
  "Dynamic metadata & Open Graph",
  "Sitemaps, robots & canonical URLs",
  "Semantic, accessible HTML",
  "Optimised images & fonts",
  "Code-splitting & lazy loading",
];

export const featuredSkill = {
  title: "Frontend Engineering",
  text: "Server-rendered Next.js apps with strong SEO, typed with TypeScript, styled with Tailwind and brought to life with GSAP.",
  logos: [
    { name: "Next.js", src: "/images/stack/next.webp" },
    { name: "React", src: "/images/stack/react.webp" },
    { name: "TypeScript", badge: "TS" },
    { name: "JavaScript", src: "/images/stack/js.webp" },
    { name: "Tailwind", src: "/images/stack/tailwind.webp" },
    { name: "GSAP", src: "/images/stack/gsap.webp" },
    { name: "Framer", src: "/images/stack/framer.webp" },
  ],
  tags: ["App Router", "SSR & Core Web Vitals", "Technical SEO"],
};

export const skillGroups = [
  {
    title: "State & Data",
    logos: ["/images/stack/redux.webp"],
    highlight: ["Zustand", "Redux Toolkit", "TanStack Query"],
    tags: ["Optimistic updates", "Cache invalidation"],
  },
  {
    title: "Backend & Real-time",
    logos: ["/images/stack/node.webp", "/images/stack/express.webp"],
    tags: ["Node.js", "Express.js", "REST API v1/v2", "Socket.io", "WebSockets", "JWT"],
  },
  {
    title: "Databases & Cloud",
    icon: "database",
    tags: ["MongoDB / Mongoose", "MySQL", "AWS S3", "Multer"],
  },
  {
    title: "Tooling & DevOps",
    logos: ["/images/stack/figma.webp"],
    tags: ["Git & GitHub", "Postman", "Vercel", "Railway", "Render", "Figma", "Linux / CLI"],
  },
];

export const marqueeStack = [
  "Next.js",
  "TypeScript",
  "React.js",
  "Node.js",
  "GSAP",
  "TanStack Query",
  "Socket.io",
  "MongoDB",
];
