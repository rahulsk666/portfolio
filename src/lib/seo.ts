import { socialLinks, siteConfig } from "@/content/site";
import { profile } from "@/content/profile";
import { education } from "@/content/experience";
import type { BlogPost } from "@/content/blogs";
import type { Project } from "@/content/projects";

const sameAs = socialLinks
  .filter((link) => link.href.startsWith("http"))
  .map((link) => link.href);

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteConfig.url}/#person`,
  name: profile.name,
  url: siteConfig.url,
  image: `${siteConfig.url}/images/rahul.jpg`,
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
  ],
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
  mainEntity: { "@id": `${siteConfig.url}/#person` },
  url: siteConfig.url,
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
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${siteConfig.url}/blogs/${post.slug}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@id": `${siteConfig.url}/#person` },
    publisher: { "@id": `${siteConfig.url}/#person` },
    mainEntityOfPage: `${siteConfig.url}/blogs/${post.slug}`,
    keywords: post.tags.join(", "),
    articleSection: post.category,
    inLanguage: "en",
  };
}

export function caseStudySchema(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${siteConfig.url}/work/${project.slug}#case-study`,
    name: `${project.title} — ${project.subtitle}`,
    description: project.description,
    creator: { "@id": `${siteConfig.url}/#person` },
    dateCreated: project.year,
    keywords: project.techStack.join(", "),
    url: `${siteConfig.url}/work/${project.slug}`,
    genre: "Software case study",
  };
}
