export const siteContent = {
  profile: {
    location: "Anaheim, California",
    intro:
      "I’m a software engineer and UC Irvine graduate, pursuing a part-time master’s in Computer Science at Cal State Fullerton. I build full-stack applications with a focus on performance, reliability, and the people using them.",
    about: [
      "I’m Thomas, a software engineer based in Anaheim, California. I graduated from UC Irvine with a B.S. in Software Engineering in March 2026 and am pursuing a part-time M.S. in Computer Science at Cal State Fullerton, expected May 2028.",
      "My work spans browser extensions, full-stack web applications, and search systems. I enjoy taking a project from its first working version through the security, testing, and performance improvements that make it ready for real users.",
      "I’m open to software engineering opportunities and relocation.",
    ],
  },
  resume: {
    href: `${process.env.PUBLIC_URL}/Thomas_Tran_Software_Engineer_Resume.pdf`,
    label: "Resume",
    filename: "Thomas_Tran_Software_Engineer_Resume.pdf",
  },
  education: [
    {
      school: "California State University, Fullerton",
      degree: "M.S. Computer Science · Part-time",
      date: "Expected May 2028",
      note: "Fullerton, California",
    },
    {
      school: "University of California, Irvine",
      degree: "B.S. Software Engineering",
      date: "March 2026",
      note: "Dean’s Honor List · Spring 2025, Winter 2026",
    },
  ],
  experience: [
    {
      company: "Shoppyist",
      role: "Software Engineer · Industry Capstone",
      date: "Sep 2025 – Mar 2026",
      context: "UC Irvine industry partnership · Irvine, CA",
      highlights: [
        "Shipped the MVP to 500+ users with the partner’s engineers and data scientists: a TypeScript Chrome extension suggesting alternative products and discounts matched to shoppers’ values.",
        "Fixed race conditions between the extension’s service worker and content scripts by redesigning message passing and shared state.",
        "Built click tracking that queues events offline and replays them to a Cloudflare Workers and MongoDB API.",
        "Cut page load from about 1 second to under 500 ms by precomputing MongoDB telemetry as static JSON for 15+ product configurations.",
      ],
      projectId: "shoppyist",
    },
  ],
  leadership: {
    title: "Eagle Scout & Senior Patrol Leader",
    organization: "Troop 413",
    date: "2016 – 2022",
    description:
      "Led a 25-person troop and organized an Eagle Scout service project.",
  },
  nav: {
    links: [
      { label: "Work", href: "#work" },
      { label: "Process", href: "#process" },
      { label: "About", href: "#about" },
      { label: "Education", href: "#education" },
      { label: "Skills", href: "#skills" },
      { label: "Contact", href: "#contact" },
    ],
  },
  availability: "Open to opportunities",
  status: "Open to software engineering roles",
  // Headline numbers, each backed by a project case study.
  impact: [
    { value: "500+", label: "users on a shipped Chrome extension" },
    { value: "1,100+", label: "craft guides in a live full-stack app" },
    { value: "50,000+", label: "documents in a ranked search engine" },
    { value: "0", label: "errors at 500 concurrent users" },
  ],
  projects: [
    {
      id: "block-by-cube",
      category: "Live website · Full-stack application",
      title: "Block by Cube",
      summary:
        "Plan real-life cube crafts from 1,100+ Minecraft items and blocks, plus player skins. Follow 3D build guides, save progress across devices with a private cloud library, and join a moderated community forum.",
      tags: ["Vue 3", "TypeScript", "Supabase", "PostgreSQL", "Three.js"],
      skills: ["Full-stack", "Frontend", "Databases", "Testing", "Performance"],
      primaryHref: "https://www.blockbycube.com/",
      primaryLabel: "Visit website",
      note: "Browse freely · Optional accounts for private cloud saves",
      featured: true,
    },
    {
      id: "vision-bucket",
      category: "Live demo · Full-stack application",
      title: "Vision Bucket",
      summary:
        "Discover films, track a watchlist, and write reviews. Explore a React/Express platform with collaborative lists, API authorization, integration tests, and safe data migrations.",
      tags: ["React", "TypeScript", "Express", "Firestore"],
      skills: ["Full-stack", "Frontend", "Backend", "Databases", "Testing"],
      primaryHref: "https://thomasdevtran.github.io/vision_bucket/#/",
      primaryLabel: "Try live demo",
      note: "No sign-in needed · Demo activity stays in your browser",
      featured: true,
    },
    {
      id: "shoppyist",
      category: "Professional project · Industry capstone",
      title: "Shoppyist",
      summary:
        "A shopping extension shipped to 500+ users that suggests alternative products and discounts matched to shoppers’ values. Cut load times, fixed cross-context race conditions, and built offline-tolerant click tracking.",
      tags: ["TypeScript", "Cloudflare Workers", "MongoDB"],
      skills: ["Frontend", "Backend", "Databases", "Performance"],
      primaryHref: "",
      primaryLabel: "",
      note: "Chrome extension · Shipped to 500+ users",
      featured: false,
    },
    {
      id: "uci-search",
      category: "Search & information retrieval",
      title: "Search Engine & Web Crawler",
      summary:
        "Ranked search across 50,000+ documents, with average queries below 500 ms. Built a multithreaded crawler and a memory-efficient indexing pipeline.",
      tags: ["Python", "TF-IDF", "Web Crawling"],
      skills: ["Backend", "Performance"],
      primaryHref: "https://github.com/thomasdevtran/UCI-websearch",
      primaryLabel: "View crawler source",
      note: "50,000+ documents · Average queries below 500 ms",
      featured: false,
    },
  ],
  // Filter chips above the project grid; each project lists its own skills.
  skillFilters: [
    "Full-stack",
    "Frontend",
    "Backend",
    "Databases",
    "Testing",
    "Performance",
  ],
  // "How I work": every step points to where it happened.
  process: [
    {
      title: "Ship a working version first",
      description:
        "Get something real in front of users, then improve it. Block by Cube launched as a browsable guide before it gained accounts, cloud saves, and a forum.",
      projectId: "block-by-cube",
      projectLabel: "Block by Cube",
    },
    {
      title: "Measure before optimizing",
      description:
        "Profile first, then fix the bottleneck the numbers point to. Profiling traced 85% of database time to offset pagination; keyset pagination raised peak reads from ~490 to ~750 requests/s.",
      projectId: "block-by-cube",
      projectLabel: "Block by Cube",
    },
    {
      title: "Protect people’s data by default",
      description:
        "Enforce ownership where the data lives, not just in the UI: row-level security and revision checks in Block by Cube, token verification and role checks in Vision Bucket.",
      projectId: "vision-bucket",
      projectLabel: "Vision Bucket",
    },
    {
      title: "Automate the checks",
      description:
        "Tests, migration checks, and dependency audits run in CI on every change, so improvements don’t quietly break what already works.",
      projectId: "vision-bucket",
      projectLabel: "Vision Bucket",
    },
  ],
  skillGroups: [
    {
      title: "Languages",
      items: ["TypeScript / JavaScript", "Python", "SQL", "Java"],
    },
    {
      title: "Web & backend",
      items: [
        "React / Vue 3",
        "HTML / CSS",
        "Three.js / Vite",
        "Chrome Extensions (Manifest V3)",
        "Node.js / Express / REST APIs / OpenAPI",
        "Cloudflare Workers / Vercel Functions",
        "AWS (EC2, S3, CloudFront)",
      ],
    },
    {
      title: "Data & tools",
      items: [
        "Supabase / PostgreSQL",
        "MongoDB / Firestore",
        "Firebase Auth / Redis",
        "Git / GitHub Actions CI/CD",
        "Linux",
        "Claude Code",
      ],
    },
    {
      title: "Testing",
      items: [
        "Vitest / Jest",
        "Supertest",
        "PGlite / Firebase emulators",
        "Unit & integration testing",
      ],
    },
  ],
  contact: {
    links: [
      {
        label: "Email",
        value: "toemasu1452@gmail.com",
        href: "mailto:toemasu1452@gmail.com",
      },
      {
        label: "GitHub",
        value: "github.com/thomasdevtran",
        href: "https://github.com/thomasdevtran",
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/ThomasTran1452",
        href: "https://www.linkedin.com/in/ThomasTran1452",
      },
    ],
  },
};
