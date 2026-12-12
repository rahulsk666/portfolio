import { capabilities } from "@/content/skills";
import { SectionLabel } from "@/components/section-label";
import { appCopy } from "@/content/appCopy";

export function Stack() {
  const copy = appCopy.stack;

  return (
    <section id="stack" className="border-b border-border py-16 lg:py-24">
      <div className="container">
        <SectionLabel>{copy.label}</SectionLabel>
        <h2 className="mt-3 text-3xl font-bold tracking-tightest text-foreground sm:text-4xl">
          {copy.title}
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {capabilities.map((capability) => (
            <article
              key={capability.title}
              className="surface-card p-6 transition-colors hover:border-muted-foreground/30"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-bold tracking-tight text-foreground">
                  {capability.title}
                </h3>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-accent">
                  <capability.icon className="h-4 w-4" aria-hidden />
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {capability.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {capability.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded border border-border px-2 py-1 font-mono text-[10px] tracking-wide text-muted-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
