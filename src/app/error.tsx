"use client";

import { appCopy } from "@/content/appCopy";

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const copy = appCopy.error;

  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="label-mono-accent">{copy.label}</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tightest text-foreground">
        {copy.title}
      </h1>
      <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
        {copy.description}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex h-11 items-center rounded-md bg-lime px-5 text-sm font-semibold text-lime-foreground transition-[filter] hover:brightness-95"
      >
        {copy.cta}
      </button>
    </div>
  );
}
