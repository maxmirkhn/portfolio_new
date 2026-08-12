import authcoreImg from "@/assets/project-authcore.jpg";
import bookwormImg from "@/assets/project-bookworm.jpg";
import imageresizoImg from "@/assets/project-imageresizo.jpg";

export const profile = {
  name: "Mohd Amir Khan",
  title: "Full-Stack Developer",
  location: "Delhi, India",
  email: "amir9425k@gmail.com",
  phone: "+919792293607",
  phoneDisplay: "+91 97922 93607",
  github: "https://github.com/maxmirkhn",
  githubHandle: "github.com/maxmirkhn",
  linkedin: "https://www.linkedin.com/in/mohd-amir-khan-418412359/",
  linkedinHandle: "linkedin.com/in/mohd-amir-khan-418412359",
  resume: "/Mohd_Amir_Khan_Resume.pdf",
  availability: "Open to full-time roles & internships",
  summary:
    "I build production-ready full-stack web applications with React, Next.js, Node.js, Express and PostgreSQL — focused on clean architecture, scalable APIs and interfaces that feel effortless.",
};

export const rotatingSubtitles = [
  "Building scalable web applications",
  "Creating production-ready software",
  "Full-Stack Developer",
  "Open Source Learner",
  "Backend Enthusiast",
  "Problem Solver",
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const timeline = [
  {
    tag: "Education",
    title: "B.Tech in Computer Science Engineering",
    period: "2023 – Present",
    body: "Pursuing my B.Tech in Computer Science Engineering while building a strong foundation in programming, data structures, algorithms and software development.",
  },

  {
    tag: "Beginning",
    title: "Started with Web Development",
    period: "The Beginning",
    body: "Started with HTML, CSS and JavaScript, then gradually moved into React and modern frontend development. Building small projects helped me understand concepts beyond just tutorials.",
  },

  {
    tag: "Full-Stack",
    title: "Started Building Complete Applications",
    period: "2025",
    body: "Moved from frontend development to full-stack applications using React, Node.js, Express and MongoDB. Built authentication, REST APIs, dashboards and complete user flows.",
  },

  {
    tag: "Projects",
    title: "From Projects to Real Products",
    period: "2025 – 2026",
    body: "Worked on projects such as BookWorm and ImageResizo, learning how frontend, backend, databases, authentication and deployment come together in a complete application.",
  },

  {
    tag: "Internship",
    title: "Web Development Intern — DroidNova",
    period: "2026 – Present",
    body: "Working on real web development tasks and gaining experience with team workflows, reusable components, API integration, debugging and deploying applications.",
  },

  {
    tag: "Current Focus",
    title: "Going Deeper into Backend Engineering",
    period: "Now",
    body: "Currently strengthening my skills in TypeScript, PostgreSQL, Prisma, Docker and system design while continuing to practice DSA and build full-stack applications.",
  },
];

export const skillGroups = [
  {
    name: "Languages",
    items: ["Java", "JavaScript", "TypeScript"],
    note: "Typed, tested, readable",
  },
  {
    name: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "Redux Toolkit", "HTML5", "CSS3"],
    note: "Interfaces that feel fast",
  },
  {
    name: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT", "Prisma ORM", "Zod", "bcrypt"],
    note: "APIs built for production",
  },
  {
    name: "Database",
    items: ["PostgreSQL", "MongoDB"],
    note: "Relational & document modelling",
  },
  {
    name: "Cloud & DevOps",
    items: ["Docker", "Vercel", "Render", "Cloudinary"],
    note: "Ship, deploy, monitor",
  },
  {
    name: "Tools",
    items: ["Git", "GitHub", "Postman", "VS Code"],
    note: "Daily engineering workflow",
  },
];

export const projects = [
  {
    name: "AuthCore API",
    slug: "authcore-api",
    kicker: "Backend service",
    image: authcoreImg,
    tagline: "A reusable authentication and authorization API for modern web applications.",
    problem:
      "Every new product rebuilds auth from scratch — and usually ships it insecurely: plaintext tokens, no role checks, no validation layer.",
    solution:
      "A reusable REST authentication core with hashed credentials, JWT sessions, refresh handling and role-based authorization enforced at the middleware layer.",
    features: [
      "Register, login and session refresh flows",
      "Role-based route protection (user / admin)",
      "Request validation before it reaches business logic",
      "Consistent error contract for clients",
    ],
    stack: ["Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "JWT", "bcrypt", "Zod"],
    architecture:
      "Layered structure: routes → middleware (auth, validation) → controllers → services → Prisma data layer, deployed on Render.",
    challenge:
      "Designing token lifetimes and role checks that stay secure without adding friction for legitimate clients.",
    result: "A reusable authentication foundation that can be integrated into new backend projects.",
    links: {
      github: "https://github.com/maxmirkhn/auth-core-api" as string | null,
      demo: "https://auth-core-api.onrender.com" as string | null,
      demoLabel: "Live Demo",
    },
  },
 {
  name: "BookWorm",
  slug: "bookworm",
  kicker: "Full-stack platform",
  image: bookwormImg,

  tagline:
    "A full-stack library management system for books, members and lending.",

  problem:
    "Managing books, members and lending records manually can make it difficult to keep track of inventory and borrowing history.",

  solution:
    "A full-stack platform with an admin dashboard for catalogue management, member records, issue/return tracking and cover uploads.",

  features: [
    "Admin dashboard with catalogue CRUD",
    "JWT authentication with protected routes",
    "Issue, return and availability tracking",
    "Cloudinary-backed cover image uploads",
  ],

  stack: [
    "React",
    "Redux Toolkit",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Cloudinary",
    "JWT",
  ],

  architecture:
    "React frontend with Redux Toolkit state, consuming an Express REST API backed by MongoDB; media is handled through Cloudinary.",

  challenge:
    "Connecting the frontend, backend and database while keeping book availability and borrowing flows consistent.",

  result:
    "Brings book management, member records and lending activity together in one application.",

  links: {
    github: "https://github.com/maxmirkhn/BookStoreProject" as string | null,
    demo: null as string | null,
    demoLabel: "Live Demo",
  },
},
  {
    name: "ImageResizo",
    slug: "imageresizo",
    kicker: "Product",
    image: imageresizoImg,
    tagline: "Privacy-first image optimization that never uploads your files.",
    problem:
      "Most compression tools ship user images to a server — slow, and unacceptable for sensitive or client work.",
    solution:
      "A Next.js tool that resizes and compresses entirely in the browser using Canvas APIs, so files never leave the device.",
    features: [
      "Browser-side resize, compress and format conversion",
      "Live before/after size comparison",
      "Batch processing with instant download",
      "Zero upload, zero storage, zero tracking",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Canvas API"],
    architecture:
      "Fully client-side pipeline: File API → Canvas transform → Blob encode → download, with typed workers keeping the UI responsive.",
    challenge:
      "Holding output quality while cutting file size dramatically, without blocking the main thread.",
    result: "A fully browser-based image optimization workflow with no server-side file storage.",
    links: {
      github: "https://github.com/DroidNova/Image-Tools" as string | null,
      demo: "https://imageresizo.com" as string | null,
      demoLabel: "Visit Website",
    },
  },
];

export const experience = [
  {
    role: "Web Development Intern",
    company: "DroidNova",
    period: "2026 – Present",
    location: "Remote",
    points: [
      "Contribute to real-world web development tasks and application features.",
      "Build and improve responsive user interfaces using modern web technologies.",
      "Integrate frontend components with APIs and handle loading, error and interaction states.",
      "Work with Git-based development workflows, debugging and iterative improvements.",
    ],
  },
];

export const stats = [
  { label: "Products shipped", value: 3, suffix: "" },
  { label: "Internship Experience", value: 1, suffix: "" },
  { label: "Certifications", value: 4, suffix: "" },
  { label: "Technologies", value: 26, suffix: "+" },
  { label: "GitHub repositories", value: 10, suffix: "+" },
];

export const certifications = [
  {
    name: "AWS Cloud Quest: Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2026",
    mark: "AWS",
    detail:
      "Cloud fundamentals covering core concepts and practical cloud skills.",
    link:
      "https://www.credly.com/badges/8a699a43-aedd-4d6f-a2dd-ac75161e8be5/linked_in_profile",
  },
  {
    name: "Software Engineer Intern Certificate",
    issuer: "HackerRank",
    date: "2026",
    mark: "HR",
    detail:
      "Certificate demonstrating software engineering fundamentals and practical assessment skills.",
    link:
      "https://www.hackerrank.com/certificates/6fd462b97ded",
  },
  {
    name: "React (Basic) Certificate",
    issuer: "HackerRank",
    date: "2026",
    mark: "HR",
    detail:
      "Certificate covering fundamental React concepts and component-based development.",
    link:
      "https://www.hackerrank.com/certificates/ef8ebadab0f4",
  },
  {
    name: "AI Agents for Beginners",
    issuer: "SkillUp",
    date: "2026",
    mark: "AI",
    detail:
      "Fundamentals of AI agents and generative AI concepts.",
    link:
      "https://simpli-web.app.link/e/PzYYlTZVv5b",
  },
];