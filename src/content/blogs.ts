export type BlogSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  code?: {
    filename: string;
    language: string;
    snippet: string;
  };
  stats?: { value: string; label: string }[];
};

export type BlogCategory =
  | "Performance"
  | "Frontend"
  | "Backend"
  | "Leadership";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string;
  dateLabel: string;
  readTime: number;
  tags: string[];
  featured?: boolean;
  takeaway: string;
  furtherReading?: {
    label: string;
    url: string;
    author: string;
  };
  sections: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "structuring-react-native-projects",
    title: "Structuring a React Native Codebase That Scales",
    excerpt:
      "A practical folder structure for React Native apps: feature modules, navigation boundaries, a typed API layer and where shared UI actually belongs.",
    category: "Frontend",
    date: "2026-12-13",
    dateLabel: "Dec 13, 2026",
    readTime: 6,
    tags: ["React Native", "Architecture", "TypeScript"],
    takeaway:
      "Organize by feature, keep navigation and data access at the edges, and enforce the boundaries with tooling. Consistency beats the perfect folder name.",
    furtherReading: {
      label: "Best Practices for Structuring Your React Native Projects",
      url: "https://medium.com/@dhidroid/best-practices-for-structuring-your-react-native-projects-1f9552a6c781",
      author: "Dhidroid",
    },
    sections: [
      {
        id: "organize-by-feature",
        heading: "1. Organize by feature, not by file type",
        paragraphs: [
          "The default React Native structure - screens/, components/, hooks/, services/ - works for about three screens. After that, every change touches four folders and you spend more time navigating the tree than building.",
          "Grouping by domain keeps a change local: features/expenses holds the screens, components, hooks, API calls and types for expenses. shared/ holds what genuinely crosses domains - buttons, formatters, the theme. When a feature is deleted, its whole folder goes with it.",
        ],
        code: {
          filename: "src/",
          language: "text",
          snippet: `src/
├── app/
│   ├── navigation/      # stacks, tabs, deep links
│   └── providers/       # theme, query client, auth
├── features/
│   ├── auth/
│   │   ├── screens/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── api/
│   │   └── types.ts
│   └── expenses/
├── shared/
│   ├── ui/              # dumb, themed components
│   ├── lib/             # formatters, helpers
│   └── types/
└── services/            # http client, storage, analytics`,
        },
      },
      {
        id: "keep-navigation-at-the-edge",
        heading: "2. Keep navigation at the edge",
        paragraphs: [
          "Navigation is the one place that should know about every screen, so keep it out of the features. app/navigation owns the stack and tab definitions, and screens never import one another.",
          "Type the route params once and reuse that type in every navigate call. Deep links, auth gating and modals live at the edge too, which makes it obvious what a screen can and cannot reach.",
        ],
      },
      {
        id: "put-the-api-behind-hooks",
        heading: "3. Put the API layer behind hooks",
        paragraphs: [
          "A component should not know whether data comes from REST, GraphQL or a local cache. Wrap the client in typed functions, then expose them through query hooks per feature.",
          "That gives one place to normalize errors, attach auth tokens and decide what is cached. When the backend changes, the diff stays inside the API module instead of spreading across screens.",
        ],
      },
      {
        id: "shared-ui-stays-dumb",
        heading: "4. Shared UI stays dumb and small",
        paragraphs: [
          "Shared components should be predictable: props in, UI out, no data fetching and no business rules. Button, TextField, EmptyState, BottomSheet - small, themed and documented.",
          "It is tempting to put \"just this one check\" inside a shared component. Resist it. A shared component with a domain rule becomes a dependency every feature has to understand.",
        ],
      },
      {
        id: "colocate-tests-types-and-fixtures",
        heading: "5. Colocate tests, types and fixtures",
        paragraphs: [
          "Tests survive longer when they live beside the code they cover. A feature-level __tests__ folder with a couple of factories beats a distant test/ tree that nobody updates.",
          "Types belong to the feature that owns the shape; only cross-feature types graduate to shared/types. Fixtures and mock servers live next to the tests that use them.",
        ],
      },
      {
        id: "enforce-the-structure",
        heading: "6. Enforce the structure with tooling",
        paragraphs: [
          "A folder convention that only lives in a README decays in a month. Path aliases plus an import-boundary lint rule stop features from reaching into each other's internals and keep shared/ from importing features.",
          "Then write the rule down: what goes in a feature, what goes in shared, and how a new feature is created. The structure that scales is the one a new teammate can follow without asking.",
        ],
      },
    ],
  },
  {
    slug: "offloading-heavy-analytics-to-web-workers",
    title: "Offloading Heavy Analytics to Web Workers in React & Next.js",
    excerpt:
      "How I moved large dataset aggregations and CSV parsing off the main UI thread to keep dashboard interactions locked at 60fps without blocking user input.",
    category: "Performance",
    date: "2024-11-18",
    dateLabel: "Nov 18, 2024",
    readTime: 8,
    tags: ["React.js", "Next.js", "Web Workers", "TypeScript"],
    featured: true,
    takeaway:
      "If a computation takes longer than a frame, it does not belong on the main thread. Move it to a worker, keep the message contract typed, and measure the blocking time before and after.",
    sections: [
      {
        id: "why-main-thread-aggregation-breaks-ux",
        heading: "1. Why main-thread aggregation breaks UX",
        paragraphs: [
          "When a React dashboard renders 25,000+ transaction rows and computes rolling 30-day averages on the main thread, JavaScript blocks layout, paint and input events. Even with useMemo, the initial filter or date-range change stalls the browser for 400ms–900ms.",
          "The fix is not a faster reduce. It is moving pure computation into a dedicated Web Worker so the main thread stays free for animations, keyboard navigation and hover states while the numbers are crunched in parallel.",
        ],
      },
      {
        id: "a-typed-promise-bridge-for-react-hooks",
        heading: "2. A typed promise bridge for React hooks",
        paragraphs: [
          "Raw postMessage listeners quickly become hard to trace across components. Instead, wrap the worker in a lightweight request-id map so every call returns a typed Promise that a hook can await like any other async function.",
          "The worker side stays deliberately dumb: receive a request, aggregate, reply with the same id. All orchestration lives in the bridge, which means the component never touches postMessage directly.",
        ],
        code: {
          filename: "workers/analytics.worker.ts",
          language: "typescript",
          snippet: `self.onmessage = (event: MessageEvent<WorkerRequest>) => {
  const { id, rows, rangeDays } = event.data;
  const grouped = aggregateByDay(rows, rangeDays);
  self.postMessage({ id, result: grouped });
};`,
        },
      },
      {
        id: "measured-impact-in-production",
        heading: "3. Measured impact in production",
        paragraphs: [
          "Combining Web Workers with query-cache hydration dropped main-thread blocking time from 680ms to under 12ms on mid-tier Android devices, keeping chart transitions completely fluid.",
        ],
        stats: [
          { value: "< 12ms", label: "Main thread block" },
          { value: "60 fps", label: "Scroll & drawers" },
          { value: "25k+", label: "Rows parsed" },
        ],
      },
    ],
  },
  {
    slug: "designing-resilient-auth-guards",
    title: "Designing Resilient Auth Guards Across Next.js & Laravel",
    excerpt:
      "Bridging Next.js App Router middleware with Laravel Sanctum tokens and role-based access control without leaking session state.",
    category: "Backend",
    date: "2024-09-12",
    dateLabel: "Sep 12, 2024",
    readTime: 6,
    tags: ["Laravel", "Next.js", "RBAC"],
    takeaway:
      "Middleware is a gate, not a source of truth. Decide authorization once, enforce it where the data lives, and let every other layer assume the decision already happened.",
    sections: [
      {
        id: "where-auth-actually-leaks",
        heading: "1. Where auth actually leaks",
        paragraphs: [
          "Most auth bugs are not broken login flows. They are places where two layers disagree: middleware thinks the user is an admin, the API thinks they are a member, and the UI renders a mix of both.",
          "Keeping a single source of truth for roles is less glamorous than a new guard utility, but it removes an entire class of bugs before they exist.",
        ],
      },
      {
        id: "middleware-as-a-gate",
        heading: "2. Middleware as a gate, not a source of truth",
        paragraphs: [
          "Next.js middleware is excellent at redirecting unauthenticated traffic and cheap at rejecting obviously wrong roles. It should not be the only place a permission is checked, because middleware runs on the edge while the data lives in the database.",
          "Laravel policies and Sanctum token scopes enforce the real decision next to the data, and the frontend treats middleware as a UX optimization rather than a security boundary.",
        ],
      },
      {
        id: "rbac-that-survives-refactors",
        heading: "3. RBAC that survives refactors",
        paragraphs: [
          "Centralize role definitions in one typed module shared by both ends of the stack. When a role changes, the compiler points at every affected branch instead of a reviewer noticing it three months later.",
        ],
      },
    ],
  },
  {
    slug: "offline-first-pwas-with-supabase",
    title: "Offline-First PWAs with Supabase & IndexedDB",
    excerpt:
      "Lessons from building SpendLux: handling optimistic expense mutations, conflict resolution and background sync on spotty networks.",
    category: "Frontend",
    date: "2024-07-08",
    dateLabel: "Jul 8, 2024",
    readTime: 7,
    tags: ["PWA", "Supabase", "IndexedDB"],
    takeaway:
      "Offline-first is a data design problem, not a service worker checkbox. Decide what wins conflicts before you write the queue, and make the UI honest about what is still pending.",
    sections: [
      {
        id: "optimistic-mutations-with-a-queue",
        heading: "1. Optimistic mutations with a queue",
        paragraphs: [
          "Every expense logged offline is written to IndexedDB with a client-generated id and a pending flag. The UI renders immediately from the local store, and a replay worker flushes the queue when connectivity returns.",
          "The pending flag is the important part: users can see what has not synced yet, which is far better than a silent lie followed by a disappeared transaction.",
        ],
      },
      {
        id: "conflict-resolution-users-understand",
        heading: "2. Conflict resolution users understand",
        paragraphs: [
          "Last-write-wins is easy to implement and confusing to live with. For expenses, the safest default is append-only: two devices adding transactions should merge, not overwrite each other.",
          "Edits are the rare case, so they carry a version number. If the server has a newer version, the client surfaces a small diff instead of discarding work.",
        ],
      },
      {
        id: "background-sync-on-spotty-networks",
        heading: "3. Background sync on spotty networks",
        paragraphs: [
          "Flaky networks fail in the middle of requests, not before them. Idempotent writes with client-generated ids make retries safe, and exponential backoff keeps a train tunnel from burning battery.",
        ],
      },
    ],
  },
  {
    slug: "60fps-transitions-with-framer-motion",
    title: "60fps UI Transitions with Framer Motion Without Layout Thrash",
    excerpt:
      "Why GPU-composited transforms and opacity beat height animations, plus practical reduced-motion patterns for production apps.",
    category: "Frontend",
    date: "2024-04-16",
    dateLabel: "Apr 16, 2024",
    readTime: 5,
    tags: ["React.js", "Framer Motion"],
    takeaway:
      "Animate transform and opacity by default. If you must animate layout, do it rarely, measure with the performance panel, and always ship a reduced-motion alternative.",
    sections: [
      {
        id: "why-height-animations-jank",
        heading: "1. Why height animations jank",
        paragraphs: [
          "Animating height forces layout on every frame, and layout is the expensive part of the pipeline. Transform and opacity can be composited on the GPU, so they usually stay at 60fps even on modest hardware.",
          "When a design calls for an expanding panel, animate a transform on a wrapper or use Framer Motion's layout prop on a small subtree rather than a long list.",
        ],
      },
      {
        id: "gpu-composited-properties",
        heading: "2. GPU-composited properties in practice",
        paragraphs: [
          "Keep animated elements on their own layer with will-change applied sparingly, and remove it after the animation. Permanent layers are a memory cost that shows up as jank elsewhere.",
          "Staggering children with a short delay reads as intentional motion, while long durations hide latency that does not exist.",
        ],
      },
      {
        id: "reduced-motion-is-part-of-the-feature",
        heading: "3. Reduced motion is part of the feature",
        paragraphs: [
          "prefers-reduced-motion is not an edge case. Collapse entrance animations to opacity changes, disable parallax, and make sure nothing depends on an animation completing to become usable.",
        ],
      },
    ],
  },
  {
    slug: "code-review-checklists-for-junior-developers",
    title: "Code Review Checklists That Help Junior Developers Grow",
    excerpt:
      "How mentoring 5+ engineers shaped a review culture focused on architecture, edge cases and clear intent over nitpicks.",
    category: "Leadership",
    date: "2024-01-22",
    dateLabel: "Jan 22, 2024",
    readTime: 5,
    tags: ["Mentoring", "Code Review"],
    takeaway:
      "A good review teaches a way of thinking. Lead with intent and architecture, ask questions instead of issuing commands, and let formatting be handled by tools.",
    sections: [
      {
        id: "review-for-intent-not-style",
        heading: "1. Review for intent, not style",
        paragraphs: [
          "If a reviewer's first comment is about spacing, the author learns that reviews are about policing details. Automate formatting and spend the human attention on naming, boundaries and failure modes.",
          "Starting with a question about the problem being solved often reveals that the code is correct but the requirement was misunderstood.",
        ],
      },
      {
        id: "checklists-that-grow-juniors",
        heading: "2. Checklists that grow juniors",
        paragraphs: [
          "A short, stable checklist works better than an exhaustive one: does it handle empty and error states, is the boundary in the right place, is there a test that would fail if the behavior regressed?",
          "Repeating the same checklist across reviews turns it into a habit the junior carries to their next task.",
        ],
      },
      {
        id: "architecture-and-edge-cases",
        heading: "3. Architecture and edge cases over nitpicks",
        paragraphs: [
          "The highest-value review comments are about where logic lives and what happens when the network fails. Those comments age well; style comments age in minutes.",
        ],
      },
    ],
  },
];

export const blogCategories = [
  "All",
  "Frontend",
  "Backend",
  "Performance",
  "Leadership",
] as const;

export const getPost = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);

export const featuredPost = blogPosts.find((post) => post.featured) ?? blogPosts[0];

export const totalReadTime = blogPosts.reduce(
  (total, post) => total + post.readTime,
  0,
);
