import Link from "next/link";
import { appCopy } from "@/content/appCopy";

export default function NotFound() {
  const copy = appCopy.notFound;

  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="label-mono-accent">{copy.label}</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tightest text-foreground sm:text-5xl">
        {copy.title}
      </h1>
      <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
        {copy.description}
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center rounded-md bg-lime px-5 text-sm font-semibold text-lime-foreground transition-[filter] hover:brightness-95"
      >
        {copy.cta}
      </Link>
    </div>
  );
}
