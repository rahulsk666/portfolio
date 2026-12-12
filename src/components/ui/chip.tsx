import { cn } from "@/lib/utils";

type ChipProps = {
  children: React.ReactNode;
  variant?: "default" | "outline" | "accent";
  className?: string;
};

export function Chip({ children, variant = "default", className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 font-mono text-[11px] font-medium leading-none tracking-wide",
        variant === "default" && "bg-muted text-muted-foreground",
        variant === "outline" && "border border-border text-muted-foreground",
        variant === "accent" && "bg-lime/10 text-accent",
        className,
      )}
    >
      {children}
    </span>
  );
}
