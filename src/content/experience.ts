export type Role = {
  title: string;
  company: string;
  status: string;
  summary: string;
  highlights: string[];
};

export const roles: Role[] = [
  {
    title: "Full Stack Product Engineer",
    company: "Freelance",
    status: "Current",
    summary:
      "Designing and shipping AI-enabled web and mobile products end to end for founders and small teams.",
    highlights: [
      "Product thinking, UI/UX and full-stack delivery in one loop",
      "React, Next.js, TypeScript, Python/FastAPI and PostgreSQL",
    ],
  },
  {
    title: "Senior Frontend Developer",
    company: "Design Direct UK",
    status: "Recent",
    summary:
      "Owned end-to-end delivery across a cross-platform mobile app, an admin dashboard and the brand website.",
    highlights: [
      "Cross-platform mobile app with Expo and React Native",
      "Admin dashboard and marketing site in Next.js",
    ],
  },
  {
    title: "Software Engineer",
    company: "QBurst",
    status: "3 years",
    summary:
      "Built scalable full-stack applications in Agile teams, creating reusable design systems and mentoring junior engineers.",
    highlights: [
      "React, TypeScript, Python and PostgreSQL",
      "Auth, RBAC and reusable component systems",
    ],
  },
];

export type EducationEntry = {
  institution: string;
  degree: string;
  period: string;
  detail?: string;
};

export const education: EducationEntry[] = [
  {
    institution: "Sahrdaya College of Engineering & Technology",
    degree: "B.Tech in Computer Science Engineering",
    period: "2018 – 2022",
    detail: "Secretary, Research and Development Club",
  },
  {
    institution: "Scaler",
    degree: "Foundation Degree, Computer Engineering",
    period: "Sep 2026 – Present",
    detail: "Systems design, data structures and AI engineering",
  },
];

export const certifications = [
  "Laravel 9 – Inventory System (Udemy)",
  "Node.js – Complete Guide (Udemy)",
];

export const languages = "English, Malayalam, Tamil, Hindi";
