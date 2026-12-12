"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  blogCategories,
  blogPosts,
  featuredPost,
  type BlogPost,
} from "@/content/blogs";
import { Chip } from "@/components/ui/chip";
import { appCopy } from "@/content/appCopy";
import { cn } from "@/lib/utils";

function PostCard({ post }: { post: BlogPost }) {
  const copy = appCopy.blogs;

  return (
    <article className="surface-card flex flex-col p-5">
      <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-label">
        <span className="text-accent">{post.category}</span>
        <span className="text-muted-foreground">
          {post.dateLabel} · {post.readTime} {copy.minRead}
        </span>
      </div>
      <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-foreground">
        <Link href={`/blogs/${post.slug}`} className="hover:text-accent">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
        {post.excerpt}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {post.tags.map((tag) => (
          <Chip key={tag}>{tag}</Chip>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-end border-t border-border pt-3">
        <Link
          href={`/blogs/${post.slug}`}
          className="inline-flex items-center gap-1 text-[13px] font-medium text-accent hover:underline"
        >
          {copy.readSummary}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

export function BlogBrowser() {
  const copy = appCopy.blogs;
  const [category, setCategory] =
    useState<(typeof blogCategories)[number]>("All");

  const matches = (post: BlogPost) =>
    category === "All" || post.category === category;

  const showFeatured = matches(featuredPost);
  const posts = blogPosts.filter(
    (post) => post.slug !== featuredPost.slug && matches(post),
  );

  return (
    <div>
      <div
        className="mt-8 flex flex-wrap gap-2"
        role="group"
        aria-label={copy.filtersAria}
      >
        {blogCategories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
              category === item
                ? "bg-lime text-lime-foreground"
                : "border border-border text-muted-foreground hover:bg-surface hover:text-foreground",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      {showFeatured && (
        <article className="surface-card mt-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-label">
            <span className="text-accent">
              {copy.featuredPrefix} // {featuredPost.category}
            </span>
            <span className="text-muted-foreground">
              {featuredPost.dateLabel} · {featuredPost.readTime} {copy.minRead}
            </span>
          </div>
          <h2 className="mt-4 max-w-3xl text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
            <Link
              href={`/blogs/${featuredPost.slug}`}
              className="hover:text-accent"
            >
              {featuredPost.title}
            </Link>
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            {featuredPost.excerpt}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {featuredPost.tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>
            <Link
              href={`/blogs/${featuredPost.slug}`}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-lime px-4 text-sm font-semibold text-lime-foreground transition-[filter] hover:brightness-95"
            >
              {copy.readArticle}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </article>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
