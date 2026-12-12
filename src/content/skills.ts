import { Database, Monitor, Server, Users } from "lucide-react";

export type Capability = {
  title: string;
  icon: typeof Monitor;
  description: string;
  skills: string[];
};

export const capabilities: Capability[] = [
  {
    title: "Frontend Architecture",
    icon: Monitor,
    description:
      "Accessible, performant interfaces with React, Next.js and animation that stays on the GPU.",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "TailwindCSS",
      "Framer Motion",
      "React Native",
    ],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    description:
      "Typed APIs, authentication and business logic that hold up under real production load.",
    skills: [
      "Python",
      "FastAPI",
      "Django",
      "Node.js",
      "NestJS",
      "REST APIs",
      "JWT / OAuth2",
    ],
  },
  {
    title: "Data & Infrastructure",
    icon: Database,
    description:
      "Relational modelling, row-level security and containerized deployments with CI/CD.",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Supabase",
      "Docker",
      "AWS",
      "CI/CD",
    ],
  },
  {
    title: "Engineering Leadership",
    icon: Users,
    description:
      "Guiding architecture decisions, reviewing code and growing junior developers.",
    skills: [
      "Team Leadership",
      "Mentoring",
      "Code Review",
      "Project Delivery",
      "Product Ownership",
    ],
  },
];
