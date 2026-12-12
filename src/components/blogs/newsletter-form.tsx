"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { appCopy } from "@/content/appCopy";

export function NewsletterForm() {
  const copy = appCopy.blogs.newsletter;
  const [email, setEmail] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email) return;

    window.location.href = `mailto:rahulsunilkumar001@gmail.com?subject=${encodeURIComponent(
      copy.subject,
    )}&body=${encodeURIComponent(
      `${copy.bodyPrefix} ${email} ${copy.bodySuffix}`,
    )}`;
    toast.info(copy.toast);
    setEmail("");
  };

  return (
    <section
      aria-labelledby="newsletter-title"
      className="surface-card mt-12 flex flex-col gap-5 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between"
    >
      <div>
        <p className="label-mono-accent">{copy.label}</p>
        <h2
          id="newsletter-title"
          className="mt-3 text-xl font-bold tracking-tight text-foreground sm:text-2xl"
        >
          {copy.title}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {copy.description}
        </p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
      >
        <label htmlFor="newsletter-email" className="sr-only">
          {copy.emailLabel}
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={copy.placeholder}
          className="h-11 flex-1 rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center rounded-md bg-lime px-5 text-sm font-semibold text-lime-foreground transition-[filter] hover:brightness-95"
        >
          {copy.submit}
        </button>
      </form>
    </section>
  );
}
