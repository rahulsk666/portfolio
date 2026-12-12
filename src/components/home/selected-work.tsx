import { SectionLabel } from "@/components/section-label";
import { ProjectBrowser } from "@/components/home/project-browser";
import { appCopy } from "@/content/appCopy";

export function SelectedWork() {
  const copy = appCopy.work;

  return (
    <section id="work" className="border-b border-border py-16 lg:py-24">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>{copy.label}</SectionLabel>
            <h2 className="mt-3 text-3xl font-bold tracking-tightest text-foreground sm:text-4xl">
              {copy.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">
            {copy.description}
          </p>
        </div>
        <ProjectBrowser />
      </div>
    </section>
  );
}
