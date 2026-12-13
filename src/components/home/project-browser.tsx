"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import {
  featuredProject,
  projectCategories,
  projects,
  type Project,
} from "@/content/projects";
import { appCopy } from "@/content/appCopy";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";

function ProjectCard({ project }: { project: Project }) {
  const copy = appCopy.work;

  return (
    <article className="surface-card group flex flex-col overflow-hidden">
      <Link
        href={`/work/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden border-b border-border"
        aria-label={`${copy.viewCaseStudy}: ${project.title}`}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-label text-muted-foreground">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h3 className="mt-3 text-lg font-bold tracking-tight text-foreground">
          <Link href={`/work/${project.slug}`} className="hover:text-accent">
            {project.title}
          </Link>{" "}
          <span className="font-normal text-muted-foreground">
            — {project.subtitle}
          </span>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-wide text-muted-foreground/80">
          {project.techStack.join(" · ")}
        </p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-accent hover:underline"
          >
            {copy.readCaseStudy}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="h-3.5 w-3.5" aria-hidden />
              {copy.code}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectBrowser() {
  const copy = appCopy.work;
  const [category, setCategory] =
    useState<(typeof projectCategories)[number]>("All");

  const matches = (project: Project) =>
    category === "All" || project.category === category;

  const showFeatured = matches(featuredProject);
  const gridProjects = projects.filter(
    (project) => project.slug !== featuredProject.slug && matches(project),
  );

  return (
    <div>
      <div
        className="mt-8 flex flex-wrap gap-2"
        role="group"
        aria-label={copy.filtersAria}
      >
        {projectCategories.map((item) => (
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
        <article className="surface-card mt-6 grid overflow-hidden lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-label">
              <span className="text-accent">
                {copy.featuredPrefix} // {featuredProject.category}
              </span>
              <span className="text-muted-foreground">
                {featuredProject.year}
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {featuredProject.title}{" "}
              <span className="font-normal text-muted-foreground">
                — {featuredProject.subtitle}
              </span>
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
              {featuredProject.description}
            </p>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {featuredProject.techStack.map((tech) => (
                <li key={tech}>
                  <Chip>{tech}</Chip>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href={`/work/${featuredProject.slug}`}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-lime px-4 text-sm font-semibold text-lime-foreground transition-[filter] hover:brightness-95"
              >
                {copy.readCaseStudy}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
              {featuredProject.githubUrl && (
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Github className="h-4 w-4" aria-hidden />
                  {copy.sourceCode}
                </a>
              )}
            </div>
          </div>
          <Link
            href={`/work/${featuredProject.slug}`}
            className="relative min-h-[240px] border-t border-border lg:border-l lg:border-t-0"
            aria-label={`${copy.viewCaseStudy}: ${featuredProject.title}`}
          >
            <Image
              src={featuredProject.image}
              alt={featuredProject.imageAlt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              loading="eager"
              className="object-cover"
            />
          </Link>
        </article>
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {gridProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {!showFeatured && gridProjects.length === 0 && (
        <p className="mt-10 text-sm text-muted-foreground">{copy.empty}</p>
      )}
    </div>
  );
}
