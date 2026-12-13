import type { Metadata } from "next";
import { SectionLabel } from "@/components/section-label";
import { BlogBrowser } from "@/components/blogs/blog-browser";
import { JsonLd } from "@/components/json-ld";
import { blogPosts, totalReadTime } from "@/content/blogs";
import { appCopy } from "@/content/appCopy";
import { blogListSchema, breadcrumbSchema, ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Engineering notes from Rahul S Kumar on React, Next.js, performance, backend systems and engineering leadership.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    title: "Blogs | Rahul S Kumar",
    description:
      "Practical notes on frontend performance, backend architecture and mentoring engineers.",
    url: "/blogs",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blogs | Rahul S Kumar",
    description:
      "Practical notes on frontend performance, backend architecture and mentoring engineers.",
    images: [ogImage.url],
  },
};

export default function BlogsPage() {
  const copy = appCopy.blogs;

  return (
    <div className="container py-12 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-8 border-b border-border pb-8">
        <div>
          <SectionLabel>{copy.label}</SectionLabel>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tightest text-foreground sm:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground">
            {copy.description}
          </p>
        </div>

        <dl className="surface-card flex divide-x divide-border">
          <div className="px-6 py-4">
            <dd className="text-2xl font-bold text-foreground">
              {blogPosts.length}
            </dd>
            <dt className="mt-1 font-mono text-[10px] uppercase tracking-label text-muted-foreground">
              {copy.published}
            </dt>
          </div>
          <div className="px-6 py-4">
            <dd className="text-2xl font-bold text-foreground">
              {totalReadTime} min
            </dd>
            <dt className="mt-1 font-mono text-[10px] uppercase tracking-label text-muted-foreground">
              {copy.totalRead}
            </dt>
          </div>
        </dl>
      </div>

      <BlogBrowser />
      <JsonLd
        data={[
          blogListSchema(blogPosts),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blogs", path: "/blogs" },
          ]),
        ]}
      />
    </div>
  );
}
