import { socialLinks, siteConfig } from "@/content/site";
import { profile } from "@/content/profile";
import { education } from "@/content/experience";
import type { BlogPost } from "@/content/blogs";
import type { Project } from "@/content/projects";

const sameAs = socialLinks
  .filter((link) => link.href.startsWith("http"))
  .map((link) => link.href);

export const ogImage = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Rahul S Kumar — Full Stack Product Engineer",
};

export const xHandle = "@RahulSunilKuma3";

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteConfig.url}/#person`,
  name: profile.name,
  url: siteConfig.url,
  image: {
    "@type": "ImageObject",
    url: `${siteConfig.url}/images/rahul.jpg`,
    width: 800,
    height: 800,
  },
  jobTitle: profile.role,
  description: siteConfig.description,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Thrissur",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  sameAs,
  alumniOf: education.map((entry) => ({
    "@type": "CollegeOrUniversity",
    name: entry.institution,
  })),
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Supabase",
    "React Native",
    "AI-Native Development",
    "Forward Deployed Engineering",
  ],
  hasOccupation: {
    "@type": "Occupation",
    name: "Full Stack Product Engineer",
    occupationLocation: { "@type": "Country", name: "India" },
    skills: "React, Next.js, TypeScript, Python, FastAPI, PostgreSQL",
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: siteConfig.name,
  description: siteConfig.description,
  publisher: { "@id": `${siteConfig.url}/#person` },
  inLanguage: "en",
};

export const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteConfig.url}/#profile`,
  mainEntity: { "@id": `${siteConfig.url}/#person` },
  url: siteConfig.url,
  name: `${profile.name} | ${profile.role}`,
  inLanguage: "en",
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function blogPostingSchema(post: BlogPost) {
  const url = `${siteConfig.url}/blogs/${post.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    image: [`${siteConfig.url}${ogImage.url}`],
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: profile.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: profile.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/icon-512.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    keywords: post.tags.join(", "),
    articleSection: post.category,
    timeRequired: `PT${post.readTime}M`,
    inLanguage: "en",
    isPartOf: { "@id": `${siteConfig.url}/blogs#blog` },
  };
}

export function blogListSchema(posts: BlogPost[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${siteConfig.url}/blogs#blog`,
    name: "Engineering Notes",
    description:
      "Practical notes on React, Next.js, backend systems and engineering leadership from Rahul S Kumar.",
    url: `${siteConfig.url}/blogs`,
    author: { "@id": `${siteConfig.url}/#person` },
    publisher: { "@id": `${siteConfig.url}/#person` },
    inLanguage: "en",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${siteConfig.url}/blogs/${post.slug}`,
      datePublished: post.date,
    })),
  };
}

export function caseStudySchema(project: Project) {
  const url = `${siteConfig.url}/work/${project.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#case-study`,
    name: `${project.title} — ${project.subtitle}`,
    description: project.description,
    image: `${siteConfig.url}${project.image}`,
    creator: { "@id": `${siteConfig.url}/#person` },
    dateCreated: project.year,
    keywords: project.techStack.join(", "),
    url,
    genre: "Software case study",
    inLanguage: "en",
  };
}
