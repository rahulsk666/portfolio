import Link from "next/link";
import { footerLinks } from "@/content/site";
import { profile } from "@/content/profile";
import { appCopy } from "@/content/appCopy";

export function Footer() {
  const copy = appCopy.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-[11px] uppercase leading-relaxed tracking-label text-muted-foreground">
          © {year} {profile.name} // {copy.builtWith}
        </p>
        <nav aria-label={copy.navAria}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="font-mono text-[11px] uppercase tracking-label text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
