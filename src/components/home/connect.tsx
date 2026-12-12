import { MapPin } from "lucide-react";
import { contactLinks } from "@/content/site";
import { profile } from "@/content/profile";
import { appCopy } from "@/content/appCopy";
import { SectionLabel } from "@/components/section-label";
import { ContactForm } from "@/components/home/contact-form";

export function Connect() {
  const copy = appCopy.connect;

  return (
    <section id="contact" className="py-16 lg:py-24">
      <div className="container grid gap-10 lg:grid-cols-[1fr_520px] lg:gap-16">
        <div>
          <SectionLabel>{copy.label}</SectionLabel>
          <h2 className="mt-3 max-w-md text-3xl font-bold tracking-tightest text-foreground sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-7 text-muted-foreground">
            {copy.description}
          </p>

          <ul className="mt-8 space-y-3">
            {contactLinks.map((link) => (
              <li key={link.title}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-lg border border-border p-3 transition-colors hover:bg-surface"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-accent">
                    <link.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-label text-muted-foreground">
                      {link.title}
                    </span>
                    <span className="block truncate text-sm text-foreground group-hover:text-accent">
                      {link.content}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-label text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {profile.location}
          </p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
