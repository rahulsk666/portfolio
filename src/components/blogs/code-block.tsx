"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { appCopy } from "@/content/appCopy";

type CodeBlockProps = {
  filename: string;
  language: string;
  snippet: string;
};

export function CodeBlock({ filename, language, snippet }: CodeBlockProps) {
  const labels = appCopy.blogDetail;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <figure className="surface-card mt-6 overflow-hidden">
      <figcaption className="flex items-center justify-between border-b border-border bg-surface px-4 py-2.5">
        <span className="font-mono text-[11px] text-muted-foreground">
          {filename}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-label text-muted-foreground transition-colors hover:text-foreground"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-accent" aria-hidden />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden />
          )}
          {copied ? labels.copied : labels.copy}
        </button>      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-foreground/90">
        <code data-language={language}>{snippet}</code>
      </pre>
    </figure>
  );
}
