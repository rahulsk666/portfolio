"use client";

import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { appCopy } from "@/content/appCopy";

type CodeBlockProps = {
  filename: string;
  language: string;
  snippet: string;
};

export function CodeBlock({ filename, language, snippet }: CodeBlockProps) {
  const labels = appCopy.blogDetail;
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), 2000);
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
          aria-live="polite"
        >
          <span className="relative inline-flex h-3.5 w-3.5 items-center justify-center">
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="check"
                  initial={
                    reduceMotion
                      ? false
                      : { scale: 0.5, opacity: 0, rotate: -20 }
                  }
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={
                    reduceMotion
                      ? undefined
                      : { scale: 0.5, opacity: 0, rotate: 20 }
                  }
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute inset-0 inline-flex items-center justify-center"
                >
                  <Check className="h-3.5 w-3.5 text-accent" aria-hidden />
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={
                    reduceMotion
                      ? false
                      : { scale: 0.5, opacity: 0, rotate: 20 }
                  }
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={
                    reduceMotion
                      ? undefined
                      : { scale: 0.5, opacity: 0, rotate: -20 }
                  }
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute inset-0 inline-flex items-center justify-center"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={copied ? "copied" : "copy"}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.12 }}
            >
              {copied ? labels.copied : labels.copy}
            </motion.span>
          </AnimatePresence>
        </button>
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-foreground/90">
        <code data-language={language}>{snippet}</code>
      </pre>
    </figure>
  );
}
