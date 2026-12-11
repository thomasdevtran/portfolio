export interface ProjectDetail {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  role: string;
  tags: string[];
  links: { label: string; href: string; external?: boolean }[];
  overview: string;
  problem: string;
  solution: string;
  features: { title: string; description: string }[];
  architecture: { layer: string; items: string[] }[];
  achievements: string[];
  /** "What changed": outcomes, with a before value when there was a baseline. */
  metrics?: { value: string; label: string; before?: string }[];
  demoNote?: string;
  artworkCredit?: string;
}

// Content follows the December 2026 résumé and reviewed project source.
export const projectDetails: ProjectDetail[] = [
  {
    id: "block-by-cube",
    title: "Block by Cube",
    subtitle:
      "A full-stack craft-planning app with interactive 3D guides, accounts, and a private cloud library for saved builds.",
    date: "Sep 2026 – Present",
    role: "Full-Stack Developer",
    tags: ["Vue 3", "TypeScript", "Three.js", "Supabase", "PostgreSQL", "Vitest", "PGlite", "Vercel"],
    links: [
      {
        label: "Visit website",
        href: "https://www.blockbycube.com/",
        external: true,
      },
      {
        label: "View source",
        href: "https://github.com/thomasdevtran/minecraft_block_by_block",
        external: true,
      },
    ],
    overview:
      "Block by Cube turns 1,100+ Minecraft items and blocks, plus custom player skins, into plans for physical cube crafts. Each guide includes paint colors, material counts, assembly steps, and 2D or interactive 3D previews. Browse without an account, or sign in to save builds and resume them on another device.",
    problem:
      "A reference image leaves makers counting pixels, estimating materials, and tracking assembly by hand. Returning to a project on another device also requires preserving its settings, images, and progress without exposing another person’s private builds.",
    solution:
      "Generate cube layouts, paint palettes, and row-by-row or layer-by-layer instructions in a standalone TypeScript engine. Pair those guides with Vue and Three.js, then use Supabase accounts, PostgreSQL access policies, and private image storage for cloud saves. Revision checks reject stale updates so an older session cannot overwrite newer saved progress.",
    features: [
      {
        title: "Searchable build catalog",
        description:
          "Browse 1,100+ items and blocks, search by name, and switch between current and older textures. Starter projects provide a quick way into a first build.",
      },
      {
        title: "Material lists & guided steps",
        description:
          "Each guide includes paint colors and cube counts, followed by painting and assembly instructions with an enlarged view of the current row.",
      },
      {
        title: "Player skin builds",
        description:
          "Turn a player skin into layer-by-layer instructions for each body part. Images are processed locally; explicitly saving a skin build stores its PNG in private cloud storage.",
      },
      {
        title: "2D & 3D previews",
        description:
          "Use a 2D grid or an interactive Three.js voxel preview. The 3D viewer loads separately so it does not block the written guide.",
      },
      {
        title: "Accounts & private cloud library",
        description:
          "Added Supabase sign-in and a My Builds library that restores settings and saved progress across devices. PostgreSQL row-level security restricts builds and skin images to their owner, while revision checks reject stale saves.",
      },
      {
        title: "Progress, print & share",
        description:
          "Keep progress on the current device, save a build to an account for later, print a complete guide, or share a link that preserves item build settings.",
      },
      {
        title: "Community & moderation",
        description:
          "Discussion topics, replies, private reports, and a moderator queue with role checks, posting quotas, and an audit trail, live in production. Sign-up includes an under-13 age screen.",
      },
      {
        title: "Load testing & keyset pagination",
        description:
          "Load-tested the live site with 500 concurrent users: zero errors, p95 page visit under 300 ms. On a staging copy seeded with 200,000 replies, profiling traced 85% of database time to offset pagination; switching to keyset pagination raised peak read capacity from ~490 to ~750 requests/s.",
      },
      {
        title: "Engine & database verification",
        description:
          "Added Vitest engine and client tests plus PGlite checks that run SQL migrations and access-policy assertions. GitHub Actions runs tests, catalog validation, type-checked builds, and dependency audits, and Vercel deploys main to production. Built with Claude Code as an AI pair engineer, with every diff reviewed before commit.",
      },
    ],
    architecture: [
      {
        layer: "Frontend",
        items: [
          "Vue and TypeScript with Vue Router",
          "Searchable catalog and guided build views",
          "2D step grid and lazily loaded Three.js voxel preview",
        ],
      },
      {
        layer: "Build Engine",
        items: [
          "Pure TypeScript image-to-cubes pipeline",
          "Paint-palette and step generation",
          "Unit tests with Vitest",
        ],
      },
      {
        layer: "Accounts & Persistence",
        items: [
          "Supabase authentication and a PostgreSQL saved-build library",
          "Owner-only row-level security and private skin-image storage",
          "Revision checks and database-enforced build and upload quotas",
          "Keyset pagination for community topics",
          "Local storage for build progress and preferences",
        ],
      },
      {
        layer: "Services & Verification",
        items: [
          "Vercel function for player-skin lookups through Mojang",
          "Redis-backed page-visit counter with Do Not Track support",
          "Vitest and PGlite checks for migrations, ownership, quotas, and moderation",
          "GitHub Actions release checks",
        ],
      },
    ],
    achievements: [
      "Published craft guides for 1,100+ Minecraft items and blocks, plus player skins",
      "Added accounts and a private library for resuming saved builds across devices",
      "Protected private builds with ownership policies and stale-update checks",
      "Shipped a moderated community forum to production",
      "Load-tested at 500 concurrent users with zero errors",
      "Raised peak database read capacity from ~490 to ~750 requests/s with keyset pagination",
      "Added repeatable engine, migration, and access-policy checks in CI/CD",
    ],
    metrics: [
      {
        before: "~490",
        value: "~750",
        label: "peak database reads per second after switching to keyset pagination",
      },
      { value: "0", label: "errors with 500 concurrent users" },
      { value: "<300 ms", label: "p95 page visit during the load test" },
      { value: "1,100+", label: "items and blocks with craft guides" },
    ],
    artworkCredit:
      "Minecraft textures and game artwork belong to Mojang Studios. Block by Cube is an independent fan project, not an official Minecraft product.",
  },
  {
    id: "shoppyist",
    title: "Shoppyist",
    subtitle:
      "A TypeScript Chrome extension shipped to 500+ users through a UC Irvine industry partnership.",
    date: "Sep 2025 – Mar 2026",
    role: "Software Engineer · Industry Capstone",
    tags: [
      "TypeScript",
      "Chrome Extensions",
      "Cloudflare Workers",
      "MongoDB",
      "Static JSON",
    ],
    links: [],
    overview:
      "Working with the industry partner’s engineers and data scientists, I shipped Shoppyist’s MVP to 500+ users: a TypeScript Chrome extension that suggests alternative products and discounts matched to shoppers’ values. My work focused on extension performance, communication between browser contexts, and offline-tolerant click tracking.",
    problem:
      "Runtime API calls added load time, integration race conditions affected coordination between browser contexts, and click tracking needed to handle interruptions in connectivity.",
    solution:
      "Precompute MongoDB telemetry into static JSON, redesign message passing between background service workers and content scripts, and buffer backend writes while offline before synchronizing when connectivity returns.",
    features: [
      {
        title: "Precomputed product data",
        description:
          "Prepared static JSON from MongoDB telemetry for 15+ product configurations, reducing the work required at runtime.",
      },
      {
        title: "Cross-context messaging",
        description:
          "Redesigned message passing and coordinated state between background service workers and content scripts to resolve integration race conditions.",
      },
      {
        title: "Click-tracking backend",
        description:
          "Built a Cloudflare Workers and MongoDB API to receive click-tracking data.",
      },
      {
        title: "Offline write buffering",
        description:
          "Buffered writes when connectivity was unavailable and synchronized them when the connection returned.",
      },
    ],
    architecture: [
      {
        layer: "Content Script",
        items: [
          "Coordinates state with background service workers",
          "Uses redesigned message passing to address integration race conditions",
        ],
      },
      {
        layer: "Background Service Workers",
        items: [
          "Coordinates extension state across browser contexts",
          "Exchanges messages with content scripts",
        ],
      },
      {
        layer: "Data & Backend",
        items: [
          "MongoDB telemetry precomputed into static JSON for 15+ product configurations",
          "Cloudflare Workers and MongoDB click-tracking backend",
          "Offline write buffering and synchronization on reconnection",
        ],
      },
    ],
    achievements: [
      "Shipped the MVP to 500+ users",
      "Reduced page load time from about 1 second to under 500 ms",
      "Supported 15+ product configurations with precomputed data",
      "Resolved integration race conditions in extension messaging",
    ],
    metrics: [
      {
        before: "~1 s",
        value: "<500 ms",
        label: "page load after precomputing telemetry as static JSON",
      },
      { value: "500+", label: "users on the shipped MVP" },
      { value: "15+", label: "product configurations served from static data" },
    ],
  },
  {
    id: "vision-bucket",
    title: "Vision Bucket",
    subtitle:
      "A React and Express movie platform with watch tracking, collaborative lists, reviews, and discussions.",
    date: "Apr 2025 – Jun 2025; resumed Sep 2026",
    role: "Full-Stack Developer",
    tags: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Firestore",
      "Firebase Auth",
      "Supertest",
      "GitHub Actions",
    ],
    links: [
      {
        label: "Try live demo",
        href: "https://thomasdevtran.github.io/vision_bucket/#/",
        external: true,
      },
      {
        label: "About the live demo",
        href: "https://thomasdevtran.github.io/vision_bucket/#/about",
        external: true,
      },
      {
        label: "Frontend source",
        href: "https://github.com/thomasdevtran/vision_bucket",
        external: true,
      },
      {
        label: "Backend source",
        href: "https://github.com/thomasdevtran/vision_bucket_backend",
        external: true,
      },
    ],
    overview:
      "Vision Bucket began as a team project. I extended the React and Express application with movie tracking, collaborative lists, reviews, and discussions, alongside backend authorization, integration tests, and a migration that preserves existing Firestore records.",
    demoNote:
      "Try it without signing in: find a film, save it to your library, add a rating or review, and reply to a discussion. Film data comes live from TMDB through the movie API. Your activity stays in this browser; the demo does not demonstrate server-side user authentication. The repositories document the full backend implementation.",
    artworkCredit:
      "Film poster artwork is provided by The Movie Database (TMDB). Vision Bucket uses the TMDB API but is not endorsed or certified by TMDB.",
    problem:
      "User-generated content needs access controls that restrict edits to authorized users. Backend changes also need repeatable integration checks, documented endpoints, and a safe way to evolve stored data.",
    solution:
      "Verify Firebase ID tokens, enforce roles and resource ownership, and run Supertest and Firebase-emulator integration tests in CI. Use a dry-run-first Firestore migration that preserves legacy records and skips already-migrated documents, with OpenAPI documentation, rate limiting, and structured request logging.",
    features: [
      {
        title: "Movie tracking & community",
        description:
          "Extended the team-built React and Express application with movie tracking, collaborative lists, reviews, and discussions. Backend checks restrict list changes to owners and permitted collaborators.",
      },
      {
        title: "Authentication & authorization",
        description:
          "Implemented Firebase ID-token verification, role-based authorization, and resource ownership checks to restrict edits to authorized users.",
      },
      {
        title: "Integration tests in CI",
        description:
          "Added Supertest and Firebase-emulator integration tests to the continuous integration workflow.",
      },
      {
        title: "Backend maintenance tools",
        description:
          "Added a dry-run-first Firestore migration that preserves legacy records and skips existing targets, plus OpenAPI documentation, rate limiting, and structured request logging.",
      },
    ],
    architecture: [
      {
        layer: "Frontend",
        items: [
          "React and TypeScript interface",
          "Movie tracking, collaborative lists, reviews, and discussion boards",
        ],
      },
      {
        layer: "Backend & Data",
        items: [
          "Node.js and Express API with Firestore",
          "Firebase ID-token verification",
          "Role-based authorization and resource ownership checks",
          "Rate limiting and structured request logging",
          "Previously deployed on AWS: Express API on EC2, React build on S3 behind CloudFront",
        ],
      },
      {
        layer: "Testing & Maintenance",
        items: [
          "Supertest and Firebase-emulator integration tests in CI",
          "Dry-run-first Firestore migration that preserves legacy records",
          "OpenAPI documentation",
        ],
      },
    ],
    achievements: [
      "Extended the original team project with backend security, testing, and CI",
      "Restricted edits through token verification, role checks, and resource ownership",
      "Added automated integration tests using Supertest and Firebase emulators",
      "Documented the API and added a migration that preserves legacy data",
    ],
  },
  {
    id: "uci-search",
    title: "Search Engine & Web Crawler",
    subtitle:
      "A Python search and crawling system covering 50,000+ documents with average query latency below 500 ms.",
    date: "Jan 2025 – Mar 2025",
    role: "Developer · Course project",
    tags: [
      "Python",
      "Information Retrieval",
      "TF-IDF",
      "Web Crawling",
      "Multithreading",
    ],
    links: [
      {
        label: "Crawler source",
        href: "https://github.com/thomasdevtran/UCI-websearch",
        external: true,
      },
    ],
    overview:
      "Built ranked search over 50,000+ documents using tokenization, stemming, and TF-IDF scoring. A multithreaded crawler collects pages, while partial indexes and on-disk merging keep the indexing process memory-efficient.",
    problem:
      "Collecting and searching a large set of web pages requires both a controlled crawler and an indexing approach that manages memory use while keeping queries fast.",
    solution:
      "Combine URL canonicalization, deduplication, domain filtering, politeness controls, and restartable crawler state with partial indexes, on-disk merging, and TF-IDF ranking.",
    features: [
      {
        title: "Ranked retrieval",
        description:
          "Tokenization, stemming, and TF-IDF scoring support ranked search across more than 50,000 documents.",
      },
      {
        title: "Memory-efficient indexing",
        description:
          "Partial indexes and on-disk merging reduced indexing memory use by 40% and kept the final index below 500 MB.",
      },
      {
        title: "Multithreaded crawling",
        description:
          "Built a crawler with URL canonicalization, deduplication, domain filtering, and politeness controls.",
      },
      {
        title: "Restartable state",
        description:
          "The crawler retains restartable state so collection can continue after an interruption.",
      },
    ],
    architecture: [
      {
        layer: "Crawler",
        items: [
          "Multithreaded page collection",
          "URL canonicalization, deduplication, and domain filtering",
          "Politeness controls and restartable state",
        ],
      },
      {
        layer: "Indexing",
        items: [
          "Tokenization and stemming",
          "Partial indexes and on-disk merging",
          "Final index below 500 MB",
        ],
      },
      {
        layer: "Query & Ranking",
        items: [
          "TF-IDF scoring over 50,000+ documents",
          "Average query latency below 500 ms",
        ],
      },
    ],
    achievements: [
      "Ranked search over 50,000+ documents",
      "Average query latency below 500 ms",
      "40% reduction in indexing memory use",
      "Final index below 500 MB",
      "Collected 50,000+ pages using a multithreaded crawler",
    ],
    metrics: [
      { value: "50,000+", label: "documents crawled, indexed, and ranked" },
      { value: "<500 ms", label: "average query latency" },
      { value: "−40%", label: "indexing memory with partial indexes" },
      { value: "<500 MB", label: "final index size" },
    ],
  },
];
export function getProjectById(id: string): ProjectDetail | undefined {
  return projectDetails.find((project) => project.id === id);
}
