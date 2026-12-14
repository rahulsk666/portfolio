import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { blogPosts, getPost } from "@/content/blogs";
import { Chip } from "@/components/ui/chip";
import { CodeBlock } from "@/components/blogs/code-block";
import { JsonLd } from "@/components/json-ld";
import { appCopy } from "@/content/appCopy";
import {
  blogPostingSchema,
  breadcrumbSchema,
  ogImage,
  xHandle,
} from "@/lib/seo";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    alternates: { canonical: `/blogs/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blogs/${post.slug}`,
      publishedTime: post.date,
      tags: post.tags,
      authors: ["Rahul S Kumar"],
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      creator: xHandle,
      images: [ogImage.url],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const copy = appCopy.blogDetail;
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const index = blogPosts.findIndex((item) => item.slug === post.slug);
  const nextPost = blogPosts[(index + 1) % blogPosts.length];

  return (
    <article className="container max-w-[1100px] py-10 lg:py-14">
      <Link
        href="/blogs"
        className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-label text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
        {copy.back}
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-label">
        <span className="text-accent">{post.category}</span>
        <span className="text-muted-foreground">
          {post.dateLabel}
        </span>
        <span className="text-muted-foreground">
          {post.readTime} {appCopy.blogs.minRead}
        </span>
      </div>

      <h1 className="mt-4 max-w-4xl text-3xl font-bold leading-[1.1] tracking-tightest text-foreground sm:text-4xl lg:text-5xl">
        {post.title}
      </h1>
      <p className="mt-5 max-w-3xl text-[15px] leading-7 text-muted-foreground">
        {post.excerpt}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
        <div className="flex items-center gap-3">
          <Image
            src="/images/rahul.webp"
            alt={copy.authorName}
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-cover"
          />
          <span>
            <span className="block text-sm font-medium text-foreground">
              {copy.authorName}
            </span>
            <span className="block text-xs text-muted-foreground">
              {copy.authorRole}
            </span>
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {post.tags.map((tag) => (
            <Chip key={tag}>{tag}</Chip>
          ))}
          {post.hashnodeUrl && (
            <a
              href={post.hashnodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md bg-lime/10 px-2.5 py-1 font-mono text-[11px] font-medium leading-none tracking-wide text-accent transition-colors hover:bg-lime/20"
            >
              {copy.hashnode}
              <ArrowUpRight className="h-3 w-3" aria-hidden />
            </a>
          )}
        </div>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0">
          <div className="prose-portfolio space-y-10">
            {post.intro && (
              <div className="space-y-4">
                {post.intro.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            )}
            {post.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24"
              >
                <h2>{section.heading}</h2>
                <div className="mt-3 space-y-4">
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                  {section.blocks?.map((block, blockIndex) => {
                    if (block.type === "paragraph") {
                      return <p key={blockIndex}>{block.text}</p>;
                    }
                    if (block.type === "list") {
                      const items = block.items.map((item) => (
                        <li key={item.slice(0, 40)}>{item}</li>
                      ));
                      return block.ordered ? (
                        <ol
                          key={blockIndex}
                          className="list-decimal space-y-2 pl-5 text-[15px] leading-7 text-muted-foreground marker:text-accent"
                        >
                          {items}
                        </ol>
                      ) : (
                        <ul
                          key={blockIndex}
                          className="list-disc space-y-2 pl-5 text-[15px] leading-7 text-muted-foreground marker:text-accent"
                        >
                          {items}
                        </ul>
                      );
                    }
                    return (
                      <CodeBlock
                        key={blockIndex}
                        filename={block.code.filename}
                        language={block.code.language}
                        snippet={block.code.snippet}
                      />
                    );
                  })}
                </div>
                {section.code && (
                  <CodeBlock
                    filename={section.code.filename}
                    language={section.code.language}
                    snippet={section.code.snippet}
                  />
                )}
                {section.stats && (
                  <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                    {section.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="surface-card p-4"
                      >
                        <dd className="text-xl font-bold text-accent">
                          {stat.value}
                        </dd>
                        <dt className="mt-1 font-mono text-[10px] uppercase tracking-label text-muted-foreground">
                          {stat.label}
                        </dt>
                      </div>
                    ))}
                  </dl>
                )}
              </section>
            ))}
          </div>

          {post.furtherReading && (
            <aside className="surface-card mt-10 p-5">
              <p className="label-mono-accent">{copy.furtherReading}</p>
              <a
                href={post.furtherReading.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 flex items-start justify-between gap-4"
              >
                <span>
                  <span className="block text-[15px] font-semibold text-foreground transition-colors group-hover:text-accent">
                    {post.furtherReading.label}
                  </span>
                  <span className="mt-1 block text-[13px] text-muted-foreground">
                    by {post.furtherReading.author}
                  </span>
                </span>
                <ArrowUpRight
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden
                />
              </a>
            </aside>
          )}

          <div className="surface-card mt-12 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="label-mono">{copy.nextArticle}</p>
              <p className="mt-2 text-lg font-bold leading-snug text-foreground">
                {nextPost.title}
              </p>
            </div>
            <Link
              href={`/blogs/${nextPost.slug}`}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md bg-lime px-4 text-sm font-semibold text-lime-foreground transition-[filter] hover:brightness-95"
            >
              {copy.readNext}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <nav aria-label="On this page" className="surface-card p-5">
              <p className="label-mono-accent">{copy.onThisPage}</p>
              <ol className="mt-3 space-y-2">
                {post.sections.map((section, sectionIndex) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block text-[13px] leading-5 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {sectionIndex + 1}.{" "}
                      {section.heading.replace(/^\d+\.\s*/, "")}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="surface-card p-5">
              <p className="label-mono-accent">{copy.keyTakeaway}</p>
              <p className="mt-3 text-[13px] leading-6 text-muted-foreground">
                {post.takeaway}
              </p>
            </div>
          </div>
        </aside>
      </div>

      <JsonLd
        data={[
          blogPostingSchema(post),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blogs", path: "/blogs" },
            { name: post.title, path: `/blogs/${post.slug}` },
          ]),
        ]}
      />
    </article>
  );
}
