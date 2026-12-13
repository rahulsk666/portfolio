"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { appCopy } from "@/content/appCopy";

type ViewTransition = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => ViewTransition;
  activeViewTransition?: unknown;
};

type ViewTransitionAnimationOptions = KeyframeAnimationOptions & {
  pseudoElement?: string;
};

const themeIcons = {
  moon: Moon,
  sun: Sun,
  monitor: Monitor,
} as const;

export function ThemeToggle() {
  const copy = appCopy.header;
  const { theme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const transitionTimer = useRef<number | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
    };
  }, []);

  const currentTheme = theme ?? "dark";
  const nextTheme =
    currentTheme === "dark"
      ? "light"
      : currentTheme === "light"
        ? "system"
        : "dark";

  const iconKey =
    !mounted || currentTheme === "dark"
      ? "moon"
      : currentTheme === "light"
        ? "sun"
        : "monitor";
  const Icon = themeIcons[iconKey];

  const actionLabel = !mounted
    ? copy.themeToLight
    : currentTheme === "dark"
      ? copy.themeToLight
      : currentTheme === "light"
        ? copy.themeToSystem
        : copy.themeToDark;

  const handleToggle = () => {
    const root = document.documentElement;
    const doc = document as ViewTransitionDocument;
    const radius = (() => {
      const rect = buttonRef.current?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const y = rect ? rect.top + rect.height / 2 : 0;
      return {
        x,
        y,
        r: Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y),
        ),
      };
    })();

    if (reduceMotion) {
      setTheme(nextTheme);
      return;
    }

    if (doc.startViewTransition && !doc.activeViewTransition) {
      const transition = doc.startViewTransition(() => {
        flushSync(() => setTheme(nextTheme));
      });

      transition.ready
        .then(() => {
          const options: ViewTransitionAnimationOptions = {
            duration: 350,
            easing: "ease-out",
            pseudoElement: "::view-transition-new(root)",
          };
          root.animate(
            {
              clipPath: [
                `circle(0px at ${radius.x}px ${radius.y}px)`,
                `circle(${radius.r}px at ${radius.x}px ${radius.y}px)`,
              ],
            },
            options,
          );
        })
        .catch(() => {
          /* transition was skipped; the theme already changed */
        });
      return;
    }

    root.classList.add("theme-anim");
    setTheme(nextTheme);
    if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
    transitionTimer.current = window.setTimeout(() => {
      root.classList.remove("theme-anim");
    }, 260);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={actionLabel}
      onClick={handleToggle}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
    >
      <span className="relative inline-flex h-4 w-4 items-center justify-center">
        {mounted ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={iconKey}
              initial={
                reduceMotion ? false : { rotate: -90, scale: 0.5, opacity: 0 }
              }
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={
                reduceMotion
                  ? undefined
                  : { rotate: 90, scale: 0.5, opacity: 0 }
              }
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute inset-0 inline-flex items-center justify-center"
            >
              <Icon className="h-4 w-4" aria-hidden />
            </motion.span>
          </AnimatePresence>
        ) : (
          <Icon className="h-4 w-4" aria-hidden />
        )}
      </span>
    </button>
  );
}
