// Content from the resume. Logos live in /public/images/stack.
export const metrics = [
  {
    value: 38,
    suffix: "%",
    title: "Faster load times",
    text: "Next.js 15 SSR, Core Web Vitals and metadata pipelines at KarayDaar.com",
    tone: "lime",
  },
  {
    value: 25,
    suffix: "%",
    title: "Lower endpoint latency",
    text: "MongoDB query and caching optimisation on high-volume APIs",
    tone: "paper",
  },
  {
    label: "Live",
    title: "Real-time by default",
    text: "Socket.io messaging and notification pipelines secured with role-based JWT",
    tone: "dark",
  },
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
