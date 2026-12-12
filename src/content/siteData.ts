import {
  Github,
  Linkedin,
  Mail,
  Monitor,
  Database,
  Cloud,
  Sparkles,
} from "lucide-react";

export const navLinks = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const socialLinks = [
  {
    label: "GitHub profile",
    href: "https://github.com/rahulsk666",
    icon: Github,
  },
  {
    label: "LinkedIn profile",
    href: "https://linkedin.com/in/rahulskumar001",
    icon: Linkedin,
  },
  {
    label: "Email Rahul S Kumar",
    href: "mailto:rahulsunilkumar001@gmail.com",
    icon: Mail,
  },
];

export const contactLinks = [
  {
    title: "Email",
    content: "rahulsunilkumar001@gmail.com",
    href: "mailto:rahulsunilkumar001@gmail.com",
    icon: Mail,
  },
  {
    title: "GitHub",
    content: "github.com/rahulsk666",
    href: "https://github.com/rahulsk666",
    icon: Github,
  },
  {
    title: "LinkedIn",
    content: "linkedin.com/in/rahulskumar001",
    href: "https://linkedin.com/in/rahulskumar001",
    icon: Linkedin,
  },
];

export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  category: string;
  year: string;
  githubUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "ViewWise - AI Property Platform",
    description:
      "Full-suite product ecosystem spanning a consumer mobile app, an operational analytics dashboard, and a brand website. Multimodal capture workflows (voice notes, camera, gallery) feed automated AI property report generation, alongside credit-based billing and user activity tracking.",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop&auto=format&q=70",
    techStack: ["React Native", "Expo", "Next.js", "FastAPI", "TypeScript"],
    category: "Full Stack",
    year: "2026",
  },
  {
    id: 2,
    title: "Workforce & Operations Platform",
    description:
      "Full-stack platform for real-time employee operations, attendance tracking, vehicle management, and operational reporting. Built with granular Row-Level Security, role-based access control, and containerized deployments.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop&auto=format&q=70",
    techStack: ["Next.js", "FastAPI", "PostgreSQL", "Supabase", "Docker"],
    category: "Full Stack",
    year: "2025",
  },
  {
    id: 3,
    title: "Inventory Analytics Platform",
    description:
      "Data-driven inventory and supplier analytics application featuring RESTful microservices, interactive reporting dashboards, and automated CI/CD pipelines on AWS.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=400&fit=crop&auto=format&q=70",
    techStack: ["Next.js", "FastAPI", "PostgreSQL", "Docker", "AWS"],
    category: "Backend",
    year: "2025",
  },
  {
    id: 4,
    title: "SpendLux - Expense Tracker",
    description:
      "A Progressive Web App for expense tracking with real-time analytics, built using Next.js, Supabase for backend, and Recharts for data visualization.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop&auto=format&q=70",
    techStack: ["Next.js", "Supabase", "Recharts", "PWA", "TailwindCSS"],
    githubUrl: "https://github.com/rahulsk666",
    category: "Full Stack",
    year: "2024",
  },
  {
    id: 5,
    title: "SoccerQ - Tournament Manager",
    description:
      "Mobile-focused web application for soccer tournament management with team registration, match scheduling, and live score updates using React and Redux.",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop&auto=format&q=70",
    techStack: ["React.js", "Redux", "Mobile-First", "JavaScript"],
    githubUrl: "https://github.com/rahulsk666",
    category: "Frontend",
    year: "2023",
  },
  {
    id: 6,
    title: "Hackathon Management Platform",
    description:
      "Full-stack platform for managing hackathon events with participant registration, team formation, project submission, and judging system.",
    image:
      "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=600&h=400&fit=crop&auto=format&q=70",
    techStack: ["Next.js", "MongoDB", "Node.js", "TypeScript"],
    githubUrl: "https://github.com/rahulsk666",
    category: "Full Stack",
    year: "2024",
  },
];

export const skillCategories = [
  {
    title: "Frontend & Mobile",
    icon: Monitor,
    color: "from-blue-500 to-cyan-500",
    skills: [
      "React.js",
      "Next.js",
      "React Native (Expo)",
      "TypeScript",
      "Tailwind CSS",
      "Redux",
      "Framer Motion",
    ],
  },
  {
    title: "Backend & APIs",
    icon: Database,
    color: "from-green-500 to-emerald-500",
    skills: [
      "Python",
      "FastAPI",
      "Django",
      "Flask",
      "Node.js",
      "NestJS",
      "Express.js",
      "REST APIs",
      "JWT / OAuth2",
    ],
  },
  {
    title: "Data & Cloud",
    icon: Cloud,
    color: "from-purple-500 to-pink-500",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Supabase",
      "Firebase",
      "AWS",
      "Docker",
      "Kubernetes",
      "CI/CD",
    ],
  },
  {
    title: "AI & Product",
    icon: Sparkles,
    color: "from-orange-500 to-red-500",
    skills: [
      "AI-Native Development",
      "LLM Integration",
      "UI/UX & Design Systems",
      "SEO",
      "Product Ownership",
    ],
  },
];

export const skillHighlights = [
  { number: "4+", title: "Years Experience" },
  { number: "15+", title: "Technologies" },
  { number: "10+", title: "Projects Delivered" },
];

export type EducationEntry = {
  institution: string;
  degree: string;
  period: string;
  detail?: string;
  skills?: string;
};

export const education: EducationEntry[] = [
  {
    institution: "Sahrdaya College of Engineering & Technology (Autonomous)",
    degree: "B.Tech in Computer Science Engineering",
    period: "Apr 2018 – May 2022",
    detail: "Secretary, Research and Development Club",
  },
  {
    institution: "Scaler",
    degree: "Foundation Degree, Computer Engineering",
    period: "Sep 2026 – Present",
    skills:
      "Python, FastAPI, Gen AI, Artificial Intelligence (AI), Product Development, Problem Solving, Data Structures, Systems Design",
  },
];

export const certifications = [
  "Laravel 9 – Inventory System (Udemy)",
  "Node.js – Complete Guide (Udemy)",
];

export const languages = "English, Malayalam, Tamil, Hindi";

export const aboutStats = [
  {
    number: "4+",
    title: "Years Experience",
    description: "Building AI-enabled products end to end",
  },
  {
    number: "15+",
    title: "Projects Delivered",
    description: "From PWAs to enterprise applications",
  },
  {
    number: "10+",
    title: "Technologies",
    description: "Full-stack expertise across modern frameworks",
  },
  {
    number: "5+",
    title: "Team Members",
    description: "Successfully mentored and led junior developers",
  },
];
