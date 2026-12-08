// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the
//  portfolio; components only handle layout and motion.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Mohd Amir Khan",
  firstName: "Amir",
  role: "Full-Stack Developer",
  location: "Delhi, India",
  timezone: "Asia/Kolkata",
  email: "amir9425k@gmail.com",
  phone: "+91 9454197686",
  status: "Open to internships & fresher roles",
  summary:
    "Computer Science undergraduate (B.Tech, 2027) building full-stack products with React, Next.js, Node.js and MongoDB, from privacy-first browser tools to AI-powered website builders.",
  socials: {
    github: "https://github.com/maxmirkhn",
    linkedin: "https://www.linkedin.com/in/mohd-amir-khan-418412359/",
  },
};

export const experience = [
  {
    company: "HyroNova",
    formerly: "DroidNova",
    url: "https://hyronova.com",
    role: "Freelance Full-Stack Developer",
    period: "Jan 2026 – Nov 2026",
    about:
      "A software studio building Android apps, web platforms and business software for clients in India and worldwide. I worked with the team's senior developer on client and in-house products.",
    team: [
      "Shipped through code reviews with a senior developer",
      "Git branching workflow and pull requests",
      "Deployments to production domains",
    ],
    engagements: [
      {
        title: "Library Management System",
        subtitle: "SaaS for self-study libraries",
        period: "Nov 2026",
        points: [
          "Built a multi-tenant platform for reading-room libraries: seat map, shifts, plans, members, fees and receipts, QR check-in, enquiries, expenses and reports",
          "Added an optional book module with catalogue, issue and return, and fines",
          "Shipped from one codebase two ways: a hosted service where libraries sign up and are approved, or a white-label install on a client's own domain and Android app (Flutter product flavors)",
          "Role-based access for super admin, owner, manager and member, kept in a single permissions map; phone OTP sign-in",
          "Swagger-documented REST API and a Dockerised stack (PostgreSQL, API, web app)",
        ],
        tech: ["NestJS", "Prisma", "PostgreSQL", "Flutter", "Docker"],
      },
      {
        title: "School Management System",
        period: "Nov 2026",
        points: [
          "Worked on HyroNova's school management platform, built on the same NestJS + Prisma + Flutter architecture as the library product",
        ],
        tech: ["NestJS", "Prisma", "PostgreSQL", "Flutter"],
      },
      {
        title: "ImageResizo",
        period: "Jan 2026 – Mar 2026",
        link: "https://imageresizo.com",
        points: [
          "Built and launched HyroNova's privacy-first image resizer, compressor and converter on a custom domain",
          "Processed every image on the client, so user files are never uploaded",
          "Improved search visibility and load speed with SEO and performance work",
        ],
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare"],
      },
    ],
  },
];

export const projects = [
  {
    id: "buildflow",
    title: "BuildFlow AI",
    tagline: "AI website builder",
    year: "2026",
    desc: "Describe a site in one sentence and get a real multi-file React + Tailwind project that runs live in the browser. Refine it by chatting, edit the code, then publish it to a public link or download it as a ZIP.",
    highlights: [
      "Gemini with structured JSON output, response validation and automatic model fallback",
      "JWT in httpOnly cookies, login rate limiting and security headers",
      "Per-user daily AI quota enforced in one atomic database update, refunded if generation fails",
      "Shipped on Vercel + Render, with an API rewrite so auth cookies stay on one domain",
    ],
    tech: ["React 19", "Tailwind CSS 4", "Sandpack", "Express 5", "MongoDB Atlas", "Gemini API"],
    visual: "buildflow",
    live: "https://build-flow-ai-rust.vercel.app",
    github: "https://github.com/maxmirkhn/BuildFlow-ai",
    note: "First load can take ~30 s while the free server wakes up",
  },
  {
    id: "solorise",
    title: "Solo Rise",
    tagline: "Habit tracker RPG",
    year: "2026",
    desc: "A gamified habit tracker that turns daily habits into quests. Tick them off to earn XP, level your hero through 6 ranks, grow 5 stats and keep your streak alive, on the web, as an installable PWA or as an Android app.",
    highlights: [
      "Daily quests with difficulty-based XP that reset at each user's own local midnight",
      "Forgiving streaks (1 missed day a week), a Perfect Day bonus and 14 badges with progress bars",
      "One React codebase shipped as a website, an installable PWA and a native Android app via Capacitor",
      "JWT in httpOnly cookies with a same-domain API rewrite, Zod validation and password-reset emails",
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "Express 5", "PostgreSQL", "Prisma", "PWA", "Capacitor"],
    visual: "solorise",
    live: "https://solo-rise-nine.vercel.app",
    github: "https://github.com/maxmirkhn/solo-rise",
    note: "Try the playable demo on the landing page, no sign-up needed",
  },
  {
    id: "imageresizo",
    title: "ImageResizo",
    tagline: "Privacy-first image tools",
    year: "2026",
    builtAt: "HyroNova",
    desc: "A browser-based image resizer, compressor and format converter, live on its own domain behind Cloudflare. Every image is processed on the device, so files are never uploaded to a server.",
    highlights: [
      "Client-side processing with modern browser APIs, zero uploads",
      "Resize, compress and convert, with exact file-size targeting",
      "SEO and web-performance work for search visibility and fast loads",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare"],
    image: "/projects/imageresizo.webp",
    live: "https://imageresizo.com",
    github: null,
  },
  {
    id: "bookworm",
    title: "BookWorm",
    tagline: "Library management system",
    year: "2025",
    desc: "A MERN library platform with secure authentication, an admin dashboard for users and the book catalogue, and automated reminders for overdue books.",
    highlights: [
      "JWT authentication with role-based access for admins and members",
      "Admin dashboard to manage users and the catalogue",
      "Scheduled cron jobs for overdue reminders, Cloudinary for image storage",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
    image: "/projects/bookworm.webp",
    live: null,
    github: null,
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"] },
  { group: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "Responsive UI"] },
  { group: "Backend", items: ["Node.js", "Express.js", "NestJS", "REST APIs", "JWT Auth", "Zod"] },
  { group: "Database", items: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma", "MySQL (basics)"] },
  { group: "Mobile", items: ["Flutter (Android & web)", "Capacitor (Android)", "PWA"] },
  { group: "Tools & Cloud", items: ["Git & GitHub", "Docker", "Postman", "Vercel", "Render", "Cloudflare", "AWS"] },
  { group: "Also", items: ["SEO", "Web Performance", "AI APIs (Gemini)"] },
];

export const marquee = [
  "React", "Next.js", "TypeScript", "Node.js", "Express", "MongoDB",
  "NestJS", "PostgreSQL", "Prisma", "Flutter", "Docker",
  "Tailwind CSS", "Gemini API", "Cloudflare", "Vercel", "AWS",
];

export const certifications = [
  { title: "AI Agents for Beginners", issuer: "Simplilearn", date: "Aug 2026" },
  { title: "Software Engineer Intern", issuer: "HackerRank", date: "Jul 2026" },
  { title: "React (Basic)", issuer: "HackerRank", date: "Jul 2026" },
  { title: "AWS Cloud Quest: Cloud Practitioner", issuer: "Amazon Web Services", date: "May 2026" },
];

export const education = [
  {
    title: "B.Tech, Computer Science Engineering",
    place: "JMS Group of Institutions, Ghaziabad",
    meta: "SGPA 7.3 (latest semester)",
    date: "2023 – 2027",
  },
  { title: "Senior Secondary (12th)", place: "ZP Inter College, Nighasan", date: "2023" },
  { title: "High School (10th)", place: "DPGIC Inter College, Nighasan", date: "2022" },
];

export const stats = [
  { value: 6, suffix: "", label: "Projects built" },
  { value: 4, suffix: "", label: "Certifications" },
  { value: 2027, suffix: "", label: "Graduating" },
];
