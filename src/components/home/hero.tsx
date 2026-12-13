import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { socialLinks } from "@/content/site";
import { featuredProject } from "@/content/projects";
import { appCopy } from "@/content/appCopy";
import { Typewriter } from "@/components/home/typewriter";

export function Hero() {
  const copy = appCopy.hero;

  return (
    <section id="hero" className="border-b border-border">
      <div className="container grid gap-12 py-14 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-label text-muted-foreground">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lime" />
            {copy.availability}
          </p>

          <h1 className="mt-6 max-w-3xl gap-0 text-4xl font-bold leading-[1.3] tracking-tightest text-foreground sm:text-5xl lg:text-[62px]">
            <span className="block min-h-[2.6em] sm:min-h-[1.3em]">
              <Typewriter words={copy.typewriterRoles} />
            </span>
            <span className="block">{copy.headlineSuffix}</span>
          </h1>

          <p className="mt-4 font-mono text-[11px] font-medium uppercase tracking-label text-accent">
            {copy.aspiration}
          </p>

          <p className="mt-6 max-w-2xl text-[15px] leading-7 text-muted-foreground">
            {copy.summary}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#work"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-lime px-5 text-sm font-semibold text-lime-foreground transition-[filter] hover:brightness-95"
            >
              {copy.primaryCta}
              <ArrowDownRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
            >
              {copy.secondaryCta}
            </Link>
          </div>

          <ul className="mt-8 flex items-center gap-1">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                >
                  <social.icon className="h-4 w-4" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside
          aria-label={copy.profileCard.ariaLabel}
          className="surface-card overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <span className="label-mono-accent">
              {copy.profileCard.eyebrow}
            </span>
            <span className="label-mono">{copy.profileCard.location}</span>
          </div>

          <dl className="grid grid-cols-3 divide-x divide-border border-b border-border">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="px-4 py-5">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-2xl font-bold tracking-tight text-foreground">
                    {stat.value}
                  </span>
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-label text-muted-foreground">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="border-b border-border px-5 py-4">
            <p className="label-mono">{copy.profileCard.stackLabel}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {profile.coreStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded border border-border px-2 py-1 font-mono text-[10px] tracking-wide text-muted-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 px-5 py-4">
            <p className="text-[13px] text-muted-foreground">
              Current:{" "}
              <span className="text-foreground">
                {copy.profileCard.currentRole}
              </span>
            </p>
            <Link
              href={`/work/${featuredProject.slug}`}
              className="inline-flex items-center gap-1 text-[13px] font-medium text-accent hover:underline"
            >
              {copy.profileCard.featuredCaseStudy}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
