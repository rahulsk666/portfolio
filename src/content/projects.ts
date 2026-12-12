export type ProjectDecision = {
  kicker: string;
  title: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  techStack: string[];
  category: "Full Stack" | "Frontend" | "Backend";
  year: string;
  featured?: boolean;
  githubUrl?: string;
  demoUrl?: string;
  caseStudy: {
    intro: string;
    role: string;
    decisions: ProjectDecision[];
    outcome: string;
  };
};

export const projects: Project[] = [
  {
    slug: "viewwise",
    title: "ViewWise",
    subtitle: "AI Property Platform",
    description:
      "Full-suite product ecosystem spanning a consumer mobile app, an operational analytics dashboard and a brand website. Multimodal capture workflows feed automated AI property report generation, alongside credit-based billing and user activity tracking.",
    image: "/images/projects/viewwise.jpg",
    imageAlt: "Modern property interior used for the ViewWise project card",
    techStack: ["React Native", "Expo", "Next.js", "FastAPI", "TypeScript"],
    category: "Full Stack",
    year: "2026",
    caseStudy: {
      intro:
        "ViewWise is a three-surface product: a consumer mobile app for capturing property data, an operations dashboard, and the public brand site. The core challenge was turning messy multimodal input into a structured, AI-generated property report with a billing model that stays fair.",
      role: "Full Stack Engineer",
      decisions: [
        {
          kicker: "Multimodal Capture",
          title: "One pipeline for voice, camera and gallery",
          body: "Voice notes, photos and gallery uploads normalize into a single job payload, so the report generator only ever consumes one input shape regardless of how the data was captured.",
        },
        {
          kicker: "AI Reports",
          title: "Automated property report generation",
          body: "Background jobs turn captured media into a structured report, with progress surfaced in the app instead of a blocking spinner.",
        },
        {
          kicker: "Billing",
          title: "Credit-based usage with activity tracking",
          body: "Credits are debited per report and every action is logged, giving users a transparent ledger and the team a reliable audit trail.",
        },
      ],
      outcome:
        "A single product ecosystem where mobile capture, AI processing, billing and the dashboard share one data model.",
    },
  },
  {
    slug: "workforce",
    title: "Workforce",
    subtitle: "Operations Platform",
    description:
      "Full-stack platform for real-time employee operations, attendance tracking, vehicle management and operational reporting. Built with granular Row-Level Security, role-based access control and containerized deployments.",
    image: "/images/projects/workforce.jpg",
    imageAlt: "Team collaborating, used for the Workforce project card",
    techStack: ["Next.js", "FastAPI", "PostgreSQL", "Supabase", "Docker"],
    category: "Full Stack",
    year: "2025",
    caseStudy: {
      intro:
        "An internal operations platform covering employees, attendance, vehicles and reporting. The hard part is not the CRUD: it is making sure the right people see exactly the right rows, in real time, without a custom permission check on every endpoint.",
      role: "Full Stack Engineer",
      decisions: [
        {
          kicker: "Security",
          title: "Row-Level Security as the source of truth",
          body: "Postgres RLS policies enforce tenancy and role boundaries at the database, so even a mistaken API query cannot leak another team's records.",
        },
        {
          kicker: "Access Control",
          title: "Role-based access across every surface",
          body: "RBAC gates both the API and the UI, keeping navigation honest about what each role can actually do.",
        },
        {
          kicker: "Delivery",
          title: "Containerized, repeatable deployments",
          body: "Docker keeps local and production environments aligned, with CI/CD handling migrations and releases.",
        },
      ],
      outcome:
        "Operations staff manage attendance, vehicles and reporting in one place, with security enforced below the application layer.",
    },
  },
  {
    slug: "inventory",
    title: "Inventory",
    subtitle: "Analytics Platform",
    description:
      "Data-driven inventory and supplier analytics application featuring RESTful microservices, interactive reporting dashboards and automated CI/CD pipelines on AWS.",
    image: "/images/projects/inventory.jpg",
    imageAlt: "Warehouse shelving used for the Inventory project card",
    techStack: ["Next.js", "FastAPI", "PostgreSQL", "Docker", "AWS"],
    category: "Backend",
    year: "2025",
    caseStudy: {
      intro:
        "An inventory and supplier analytics product where the value is in the reporting: stock levels, supplier performance and trends need to be accurate, fast and understandable for non-technical operators.",
      role: "Backend-focused Full Stack Engineer",
      decisions: [
        {
          kicker: "Architecture",
          title: "RESTful microservices with clear boundaries",
          body: "Inventory, suppliers and reporting each own their domain, which keeps deployments small and failures contained.",
        },
        {
          kicker: "Analytics",
          title: "Interactive reporting dashboards",
          body: "Aggregations are computed close to the data and delivered in shapes the dashboard can render without client-side number crunching.",
        },
        {
          kicker: "Delivery",
          title: "Automated CI/CD on AWS",
          body: "Pipelines build, test and deploy each service, so shipping a reporting change does not require a manual runbook.",
        },
      ],
      outcome:
        "Operators get a live picture of stock and supplier performance instead of juggling spreadsheets.",
    },
  },
  {
    slug: "spendlux",
    title: "SpendLux",
    subtitle: "Expense Tracker",
    description:
      "Offline-first Progressive Web App for personal finance tracking with real-time Supabase sync, interactive Recharts analytics and a fast keyboard-first entry flow.",
    image: "/images/projects/spendlux.jpg",
    imageAlt: "Financial dashboard on a laptop used for the SpendLux project card",
    techStack: ["Next.js", "Supabase", "Recharts", "PWA", "TailwindCSS"],
    category: "Full Stack",
    year: "2024",
    featured: true,
    githubUrl: "https://github.com/rahulsk666/",
    caseStudy: {
      intro:
        "SpendLux is an offline-first PWA that turns daily expense logging into instant cash-flow intelligence. It has to feel instant on a flaky mobile connection, keep multiple devices in sync, and still be pleasant to use with a keyboard.",
      role: "Solo Full Stack Engineer",
      decisions: [
        {
          kicker: "Real-Time Sync",
          title: "Supabase Row-Level Security",
          body: "Postgres RLS policies plus real-time subscriptions mean multi-device expense entries appear instantly without polling, and every row is scoped to its owner.",
        },
        {
          kicker: "Offline PWA",
          title: "Service worker mutation queue",
          body: "Mutations made offline are queued in IndexedDB and replayed automatically on network recovery, so a dropped connection never loses a transaction.",
        },
        {
          kicker: "Visualization",
          title: "Memoized Recharts pipelines",
          body: "Category breakdowns and 30-day burn-rate curves use memoized selectors so chart re-renders stay smooth at 60fps.",
        },
        {
          kicker: "Accessibility",
          title: "Keyboard-first entry",
          body: "Quick-entry shortcuts and high-contrast tokens bring the time to log an expense under four seconds.",
        },
      ],
      outcome:
        "A finance tracker that works on a train, syncs when it reconnects and keeps the dashboard fluid.",
    },
  },
  {
    slug: "soccerq",
    title: "SoccerQ",
    subtitle: "Tournament Manager",
    description:
      "Mobile-focused web application for soccer tournament management with team registration, match scheduling and live score updates built on React and Redux.",
    image: "/images/projects/soccerq.jpg",
    imageAlt: "Football on a pitch used for the SoccerQ project card",
    techStack: ["React.js", "Redux", "Mobile-First", "JavaScript"],
    category: "Frontend",
    year: "2023",
    githubUrl: "https://github.com/rahulsk666/",
    caseStudy: {
      intro:
        "SoccerQ runs tournaments from a phone: organizers register teams, schedule fixtures and update scores while the bracket is live. The constraint is that everything has to work one-handed on a mid-range device.",
      role: "Frontend Engineer",
      decisions: [
        {
          kicker: "State",
          title: "Predictable tournament state with Redux",
          body: "Teams, fixtures and scores live in a single normalized store, so the bracket, schedule and live views never disagree.",
        },
        {
          kicker: "Mobile-First",
          title: "Designed for one-handed use",
          body: "Touch targets, sticky actions and compact tables keep score entry fast on a phone at the pitch.",
        },
        {
          kicker: "Live Updates",
          title: "Scores reflected across views",
          body: "A score change updates the match card, the standings and the bracket from one action.",
        },
      ],
      outcome:
        "Organizers run a tournament from their phone instead of a spreadsheet at the end of the day.",
    },
  },
  {
    slug: "hackathon",
    title: "Hackathon",
    subtitle: "Management Platform",
    description:
      "Full-stack platform for managing hackathon events with participant registration, team formation, project submission and a judging system.",
    image: "/images/projects/hackathon.jpg",
    imageAlt: "Developers collaborating at a hackathon used for the Hackathon project card",
    techStack: ["Next.js", "MongoDB", "Node.js", "TypeScript"],
    category: "Full Stack",
    year: "2024",
    githubUrl: "https://github.com/rahulsk666/",
    caseStudy: {
      intro:
        "A hackathon platform has to survive a very compressed timeline: open registration, form teams, collect submissions and run judging, all within a weekend.",
      role: "Full Stack Engineer",
      decisions: [
        {
          kicker: "Registration",
          title: "Participant and team flows that match reality",
          body: "Participants can register solo or join a team, and organizers can resolve roster changes without editing the database by hand.",
        },
        {
          kicker: "Submissions",
          title: "Project submission with clear deadlines",
          body: "Submissions are versioned against a deadline, so late entries are visible rather than silently overwriting earlier work.",
        },
        {
          kicker: "Judging",
          title: "Structured scoring for judges",
          body: "Judges score against shared criteria, and results aggregate automatically instead of being tallied in a spreadsheet.",
        },
      ],
      outcome:
        "Event organizers get one system for registration through awards, instead of four disconnected forms.",
    },
  },
];

export const projectCategories = ["All", "Full Stack", "Frontend", "Backend"] as const;

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const featuredProject =
  projects.find((project) => project.featured) ?? projects[0];
