import { cn } from "@/lib/utils";

type SectionLabelProps = {
  children: React.ReactNode;
  tone?: "accent" | "muted";
  className?: string;
};

export function SectionLabel({
  children,
  tone = "accent",
  className,
}: SectionLabelProps) {
  return (
    <p
      className={cn(
        "font-mono text-[11px] font-medium uppercase leading-none tracking-label",
        tone === "accent" ? "text-accent" : "text-muted-foreground",
        className,
      )}
    >
      {children}
    </p>
  );
}
