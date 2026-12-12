import { ArrowUpRight, Download } from "lucide-react";
import {
  certifications,
  education,
  languages,
  roles,
} from "@/content/experience";
import { profile } from "@/content/profile";
import { appCopy } from "@/content/appCopy";
import { SectionLabel } from "@/components/section-label";

export function Experience() {
  const copy = appCopy.experience;

  return (
    <section id="about" className="border-b border-border py-16 lg:py-24">
      <div className="container grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
        <div>
          <SectionLabel>{copy.label}</SectionLabel>
          <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tightest text-foreground sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted-foreground">
            {copy.summary}
          </p>

          <ol className="mt-8 space-y-7 border-l border-border pl-6">
            {roles.map((role) => (
              <li key={`${role.company}-${role.title}`} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[29px] top-1.5 h-2 w-2 rounded-full bg-lime"
                />
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-[15px] font-semibold text-foreground">
                    {role.title}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-label text-accent">
                    {role.status}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {role.company}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {role.summary}
                </p>
              </li>
            ))}
          </ol>

          <a
            href={profile.resumeUrl}
            download
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-md bg-lime px-5 text-sm font-semibold text-lime-foreground transition-[filter] hover:brightness-95"
          >
            <Download className="h-4 w-4" aria-hidden />
            {copy.resumeCta}
          </a>
        </div>

        <div className="space-y-4">
          <div className="surface-card p-5">
            <p className="label-mono">{copy.educationTitle}</p>
            <ul className="mt-4 space-y-4">
              {education.map((entry) => (
                <li key={entry.institution}>
                  <p className="text-sm font-medium text-foreground">
                    {entry.degree}
                  </p>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">
                    {entry.institution}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-label text-muted-foreground">
                    {entry.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card p-5">
            <p className="label-mono">{copy.certificationsTitle}</p>
            <ul className="mt-3 space-y-2">
              {certifications.map((certification) => (
                <li
                  key={certification}
                  className="flex items-start gap-2 text-[13px] text-muted-foreground"
                >
                  <ArrowUpRight
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                    aria-hidden
                  />
                  {certification}
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card p-5">
            <p className="label-mono">{copy.languagesTitle}</p>
            <p className="mt-3 text-[13px] text-muted-foreground">
              {languages}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
