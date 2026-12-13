import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { appCopy } from "@/content/appCopy";
import { SectionLabel } from "@/components/section-label";
import { JsonLd } from "@/components/json-ld";
import {
  breadcrumbSchema,
  caseStudySchema,
  xHandle,
} from "@/lib/seo";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  return {
    title: `${project.title} Case Study`,
    description: project.description,
    keywords: project.techStack,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} — ${project.subtitle} Case Study`,
      description: project.description,
      url: `/work/${project.slug}`,
      authors: ["Rahul S Kumar"],
      images: [
        {
          url: project.image,
          width: 900,
          height: 600,
          alt: project.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${project.subtitle} Case Study`,
      description: project.description,
      creator: xHandle,
      images: [project.image],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const copy = appCopy.caseStudy;
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <article className="container py-10 lg:py-14">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-label text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
        {copy.back}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
        <div>
          <p className="label-mono-accent">
            {copy.labelPrefix} // {project.year} // {project.category}
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-[1.08] tracking-tightest text-foreground sm:text-4xl lg:text-5xl">
            {project.title}{" "}
            <span className="text-muted-foreground">
              — {project.subtitle}
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted-foreground">
            {project.caseStudy.intro}
          </p>
        </div>

        <dl className="surface-card divide-y divide-border">
          <div className="flex items-start justify-between gap-4 px-5 py-3.5">
            <dt className="label-mono">{copy.role}</dt>
            <dd className="text-right text-sm text-foreground">
              {project.caseStudy.role}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4 px-5 py-3.5">
            <dt className="label-mono">{copy.year}</dt>
            <dd className="text-right text-sm text-foreground">
              {project.year}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4 px-5 py-3.5">
            <dt className="label-mono">{copy.stack}</dt>
            <dd className="max-w-[220px] text-right font-mono text-[11px] leading-5 text-accent">
              {project.techStack.join(" · ")}
            </dd>
          </div>
          {project.githubUrl && (
            <div className="px-5 py-3.5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" aria-hidden />
                {copy.sourceCode}
              </a>
            </div>
          )}
        </dl>
      </div>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-border">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          priority
          sizes="(min-width: 1200px) 1200px, 100vw"
          className="object-cover"
        />
      </div>

      <section className="mt-12 border-t border-border pt-10">
        <div className="grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-12">
          <div>
            <SectionLabel>{copy.architectureLabel}</SectionLabel>
            <h2 className="mt-3 text-3xl font-bold tracking-tightest text-foreground">
              {copy.decisionsTitle}
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {project.caseStudy.outcome}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {project.caseStudy.decisions.map((decision, decisionIndex) => (
              <article
                key={decision.title}
                className="surface-card p-5"
              >
                <p className="font-mono text-[10px] uppercase tracking-label text-accent">
                  {String(decisionIndex + 1).padStart(2, "0")} //{" "}
                  {decision.kicker}
                </p>
                <h3 className="mt-3 text-[15px] font-bold text-foreground">
                  {decision.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {decision.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="surface-card mt-12 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="label-mono">{copy.nextProject}</p>
          <p className="mt-2 text-lg font-bold leading-snug text-foreground">
            {nextProject.title} — {nextProject.subtitle}
          </p>
        </div>
        <Link
          href={`/work/${nextProject.slug}`}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md bg-lime px-4 text-sm font-semibold text-lime-foreground transition-[filter] hover:brightness-95"
        >
          {copy.exploreNext}
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <JsonLd
        data={[
          caseStudySchema(project),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/#work" },
            { name: project.title, path: `/work/${project.slug}` },
          ]),
        ]}
      />
    </article>
  );
}
