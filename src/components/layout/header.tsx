"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "@/content/site";
import { profile } from "@/content/profile";
import { appCopy } from "@/content/appCopy";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

export function Header() {
  const copy = appCopy.header;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href.startsWith("/blogs")) return pathname.startsWith("/blogs");
    if (href.startsWith("/#work")) return pathname.startsWith("/work");
    return false;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 text-[15px] font-bold tracking-tight text-foreground"
        >
          <img
            src="/icon.svg"
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 shrink-0 rounded-[6px]"
          />
          <span className="truncate">{profile.name}</span>
          <span className="hidden font-mono text-[11px] font-medium uppercase tracking-label text-muted-foreground sm:inline">
            {copy.brandSuffix}
          </span>
        </Link>

        <nav aria-label={copy.navAria} className="hidden md:block">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={cn(
                    "text-sm transition-colors hover:text-foreground",
                    isActive(link.href)
                      ? "text-accent"
                      : "text-muted-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="hidden h-10 items-center gap-1.5 rounded-md bg-lime px-4 text-sm font-semibold text-lime-foreground transition-[filter] hover:brightness-95 sm:inline-flex"
          >
            {copy.hireCta}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? copy.menuClose : copy.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-background md:hidden"
        >
          <nav aria-label={copy.mobileNavAria} className="container py-4">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="flex items-center justify-between border-b border-border py-3 text-sm text-foreground last:border-0"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="h-4 w-4 text-muted-foreground"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/#contact"
              className="mt-4 flex h-11 items-center justify-center rounded-md bg-lime text-sm font-semibold text-lime-foreground"
            >
              {copy.hireCta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
